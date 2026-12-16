import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookMarked,
  BookOpen,
  Globe,
  ScrollText,
  Sparkles,
  Store,
  UserCheck,
  UserCircle2,
} from 'lucide-react';
import { t } from '@domain/i18n/dictionary';
import {
  createDefaultProfile,
  type PersistenceRepository,
  type ReadingRecord,
  type UserProfileState,
} from '@domain/persistence/types';
import type { Locale } from '@domain/tarot/types';
import { audioManager } from '@services/audio/AudioManager';
import { createGuestStore } from '@services/storage/guestStore';
import {
  getCurrentSession,
  getSupabaseClient,
  isSupabaseConfigured,
  onAuthStateChange,
} from '@services/supabase/client';
import { createSupabaseStore } from '@services/supabase/supabaseStore';
import { syncGuestToCloud } from '@services/supabase/syncGuestToCloud';
import { AudioControls } from '@ui/components/AudioControls';
import { AuthModal } from '@ui/components/AuthModal';
import { CompendiumView } from '@ui/views/CompendiumView';
import { FreeReadingView } from '@ui/views/FreeReadingView';
import { JournalView } from '@ui/views/JournalView';
import { ShopView } from '@ui/views/ShopView';

export type AppNavTab = 'table' | 'journal' | 'compendium' | 'shop' | 'prologue';

interface NavTabItem {
  readonly id: AppNavTab;
  readonly label: { readonly en: string; readonly vi: string };
}

const NAV_TABS: readonly NavTabItem[] = [
  { id: 'table', label: { en: t('en', 'nav.table'), vi: t('vi', 'nav.table') } },
  { id: 'journal', label: { en: t('en', 'nav.journal'), vi: t('vi', 'nav.journal') } },
  { id: 'compendium', label: { en: t('en', 'nav.compendium'), vi: t('vi', 'nav.compendium') } },
  { id: 'shop', label: { en: 'Atelier Shop', vi: 'Cửa Hàng Cổ Vật' } },
  { id: 'prologue', label: { en: t('en', 'nav.prologue'), vi: t('vi', 'nav.prologue') } },
];

function renderTabIcon(tabId: AppNavTab) {
  const props = { className: 'h-3.5 w-3.5 shrink-0', 'aria-hidden': true as const };
  switch (tabId) {
    case 'table':
      return <Sparkles {...props} />;
    case 'journal':
      return <BookOpen {...props} />;
    case 'compendium':
      return <BookMarked {...props} />;
    case 'shop':
      return <Store {...props} />;
    case 'prologue':
      return <ScrollText {...props} />;
  }
}

const READING_REPUTATION_REWARD = 15;

export function App() {
  const guestStore = useMemo<PersistenceRepository>(() => createGuestStore(), []);
  const rewardedReadingIdsRef = useRef<Set<string>>(new Set());

  const [activeTab, setActiveTab] = useState<AppNavTab>('table');
  const [locale, setLocale] = useState<Locale>('en');
  const [profile, setProfile] = useState<UserProfileState | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const repository = useMemo<PersistenceRepository>(() => {
    if (userId) {
      const client = getSupabaseClient();
      if (client) {
        return createSupabaseStore(client, userId);
      }
    }
    return guestStore;
  }, [guestStore, userId]);

  const syncCloudOnSignIn = useCallback(
    async (nextUserId: string) => {
      const client = getSupabaseClient();
      if (!client) {
        return;
      }
      const cloudStore = createSupabaseStore(client, nextUserId);
      try {
        await syncGuestToCloud(guestStore, cloudStore);
      } catch {
        // Non-fatal: active cloud repository still loads cleanly even if guest sync is interrupted.
      }
    },
    [guestStore],
  );

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      return;
    }

    let cancelled = false;
    void getCurrentSession()
      .then((session) => {
        if (cancelled) {
          return;
        }
        setUserId(session?.user?.id ?? null);
        setUserEmail(session?.user?.email ?? null);
      })
      .catch(() => {
        // Stay gracefully in guest mode if initial session lookup fails.
      });

    const unsubscribe = onAuthStateChange((event, session) => {
      const nextUser = session?.user ?? null;
      setUserId(nextUser?.id ?? null);
      setUserEmail(nextUser?.email ?? null);
      if (event === 'SIGNED_IN' && nextUser) {
        void syncCloudOnSignIn(nextUser.id);
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [syncCloudOnSignIn]);

  useEffect(() => {
    let cancelled = false;
    void repository
      .getProfile()
      .then((loaded) => {
        if (cancelled) {
          return;
        }
        if (!loaded) {
          setProfile(null);
          return;
        }
        setProfile(loaded);
        setLocale(loaded.preferredLocale);
      })
      .catch(() => {
        // Non-fatal: defaults remain usable offline.
      });

    return () => {
      cancelled = true;
    };
  }, [repository]);

  const handleProfileUpdate = useCallback((nextProfile: UserProfileState) => {
    setProfile(nextProfile);
    setLocale(nextProfile.preferredLocale);
  }, []);

  const handleReadingSaved = useCallback(
    (record: ReadingRecord) => {
      if (rewardedReadingIdsRef.current.has(record.id)) {
        return;
      }
      rewardedReadingIdsRef.current.add(record.id);

      const nowIso = new Date().toISOString();
      setProfile((prev) => {
        const base = prev ?? { ...createDefaultProfile(nowIso), preferredLocale: locale };
        const nextProfile: UserProfileState = {
          ...base,
          reputationPoints: base.reputationPoints + READING_REPUTATION_REWARD,
          updatedAt: nowIso,
        };
        void repository.saveProfile(nextProfile).catch(() => {});
        return nextProfile;
      });
    },
    [locale, repository],
  );

  const handleToggleLocale = () => {
    audioManager.unlock();
    audioManager.playSfx('sfx_ui_click');
    const nextLocale: Locale = locale === 'en' ? 'vi' : 'en';
    setLocale(nextLocale);

    const nowIso = new Date().toISOString();
    const nextProfile: UserProfileState = profile
      ? { ...profile, preferredLocale: nextLocale, updatedAt: nowIso }
      : { ...createDefaultProfile(nowIso), preferredLocale: nextLocale };
    setProfile(nextProfile);
    void repository.saveProfile(nextProfile).catch(() => {});
  };

  const handleTabSelect = (tabId: AppNavTab) => {
    audioManager.unlock();
    audioManager.playSfx('sfx_ui_click');
    setActiveTab(tabId);
  };

  const placeholderCopy =
    locale === 'vi'
      ? {
          eyebrow: 'Sắp Ra Mắt Trong Atelier',
          description:
            'Phân hệ này đã được định tuyến sẵn trong khung điều hướng và sẽ kết nối cùng sổ lưu trữ hiện tại của bạn.',
          backToTable: 'Quay Lại Bàn Trải Bài',
        }
      : {
          eyebrow: 'Atelier Module Reserved',
          description:
            'This section is wired into the navigation shell and shares your active Guest or Cloud persistence ledger.',
          backToTable: 'Return to Reading Table',
        };

  const activeTabMeta = NAV_TABS.find((item) => item.id === activeTab) ?? NAV_TABS[0]!;

  return (
    <div className="min-h-screen bg-[#f4ecd8] text-[#231b15]">
      <header className="border-b-2 border-[#231b15] bg-[#faf4e4] px-4 py-2.5">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          {/* Brand & Primary Navigation */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#231b15] bg-[#efe3c6]">
                <Sparkles className="h-4 w-4 text-[#7c5822]" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-base leading-tight font-semibold tracking-wide text-[#231b15]">
                  {t(locale, 'app.title')}
                </h1>
                <p className="text-[10px] tracking-[0.18em] text-[#6d5943] uppercase">
                  {t(locale, 'app.subtitle')}
                </p>
              </div>
            </div>

            <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-1.5">
              {NAV_TABS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleTabSelect(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-medium transition ${
                      isActive
                        ? 'border-[#231b15] bg-[#231b15] text-[#faf4e4]'
                        : 'border-[#231b15]/50 bg-[#efe3c6] text-[#231b15] hover:bg-[#e5d4ad]'
                    }`}
                  >
                    {renderTabIcon(tab.id)}
                    <span>{tab.label[locale]}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Utility Bar: Reputation, Language Switcher, Audio Controls, Auth / Sync */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleTabSelect('shop')}
              data-testid="header-reputation-badge"
              title={locale === 'vi' ? 'Mở Cửa Hàng Cổ Vật' : 'Open Atelier Shop'}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-2.5 py-1.5 text-xs font-semibold tracking-wider text-[#231b15] shadow-[2px_2px_0_#231b15] transition hover:bg-[#e5d4ad]"
            >
              <Award className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
              <span>{profile?.reputationPoints ?? 0} RP</span>
            </button>

            <button
              type="button"
              onClick={handleToggleLocale}
              aria-label={t(locale, 'common.language')}
              data-testid="language-switcher"
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-2.5 py-1.5 text-xs font-semibold tracking-wider text-[#231b15] uppercase shadow-[2px_2px_0_#231b15] transition hover:bg-[#e5d4ad]"
            >
              <Globe className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
              <span>{locale === 'en' ? 'EN / VI' : 'VI / EN'}</span>
            </button>

            <AudioControls manager={audioManager} />

            <button
              type="button"
              onClick={() => {
                audioManager.unlock();
                audioManager.playSfx('sfx_ui_click');
                setIsAuthModalOpen(true);
              }}
              data-testid="auth-modal-trigger"
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-3 py-1.5 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase shadow-[2px_2px_0_#7c5822] transition hover:bg-[#3a2d23]"
            >
              {userEmail ? (
                <UserCheck className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
              ) : (
                <UserCircle2 className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
              )}
              <span className="max-w-[140px] truncate">
                {userEmail ??
                  (isSupabaseConfigured() ? t(locale, 'auth.signIn') : t(locale, 'auth.guestMode'))}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] p-3 sm:p-4">
        {activeTab === 'table' ? (
          <FreeReadingView
            repository={repository}
            locale={locale}
            audio={audioManager}
            defaultAllowReversed={profile?.allowReversed ?? true}
            cardBackId={profile?.equippedCardBack ?? 'classic_ivory'}
            tableclothId={profile?.equippedTablecloth ?? 'emerald_baize'}
            onReadingSaved={handleReadingSaved}
          />
        ) : activeTab === 'journal' ? (
          <JournalView
            repository={repository}
            locale={locale}
            onBackToTable={() => handleTabSelect('table')}
          />
        ) : activeTab === 'compendium' ? (
          <CompendiumView repository={repository} locale={locale} />
        ) : activeTab === 'shop' ? (
          <ShopView
            repository={repository}
            locale={locale}
            profile={profile}
            onProfileUpdate={handleProfileUpdate}
            onBackToTable={() => handleTabSelect('table')}
          />
        ) : (
          <section className="mx-auto my-8 max-w-xl border-2 border-[#231b15] bg-[#faf4e4] p-2 shadow-[6px_6px_0_#231b15]">
            <div className="border border-[#231b15]/70 px-8 py-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#231b15] bg-[#efe3c6]">
                {renderTabIcon(activeTab)}
              </div>
              <p className="text-xs tracking-[0.24em] text-[#6d5943] uppercase">
                {placeholderCopy.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-wide text-[#231b15]">
                {activeTabMeta.label[locale]}
              </h2>
              <div className="mx-auto my-4 h-px w-28 bg-[#231b15]/35" />
              <p className="text-sm leading-relaxed text-[#4b3c2d]">
                {placeholderCopy.description}
              </p>
              <button
                type="button"
                onClick={() => handleTabSelect('table')}
                className="mt-6 cursor-pointer border border-[#231b15] bg-[#231b15] px-4 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
              >
                {placeholderCopy.backToTable}
              </button>
            </div>
          </section>
        )}
      </main>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        userEmail={userEmail}
        onAuthSuccess={() => {
          void getCurrentSession().then((session) => {
            const nextUser = session?.user ?? null;
            setUserId(nextUser?.id ?? null);
            setUserEmail(nextUser?.email ?? null);
            if (nextUser) {
              void syncCloudOnSignIn(nextUser.id);
            }
          });
        }}
        onSignOutSuccess={() => {
          setUserId(null);
          setUserEmail(null);
        }}
      />
    </div>
  );
}

export default App;
