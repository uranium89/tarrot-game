import { Filter, defaultFilterVert } from 'pixi.js';

export interface VintageEngravingFilterOptions {
  readonly sepiaAmount?: number;
  readonly contrast?: number;
  readonly vignetteStrength?: number;
  readonly paperWarmth?: number;
  readonly engravingGrain?: number;
}

const DEFAULT_OPTIONS: Required<VintageEngravingFilterOptions> = {
  sepiaAmount: 0.44,
  contrast: 1.15,
  vignetteStrength: 0.3,
  paperWarmth: 0.38,
  engravingGrain: 0.035,
};

const GL_FRAGMENT = /* glsl */ `
in vec2 vTextureCoord;
out vec4 finalColor;

uniform sampler2D uTexture;
uniform highp vec4 uInputSize;
uniform highp vec4 uOutputFrame;
uniform float uSepia;
uniform float uContrast;
uniform float uVignette;
uniform float uWarmth;
uniform float uGrain;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec4 texel = texture(uTexture, vTextureCoord);
  if (texel.a <= 0.0001) {
    finalColor = vec4(0.0);
    return;
  }

  vec3 rgb = texel.rgb / texel.a;

  // Warm sepia / aged ink tone
  vec3 sepia = vec3(
    dot(rgb, vec3(0.393, 0.769, 0.189)),
    dot(rgb, vec3(0.349, 0.686, 0.168)),
    dot(rgb, vec3(0.272, 0.534, 0.131))
  );
  vec3 toned = mix(rgb, sepia, clamp(uSepia, 0.0, 1.0));

  // Woodcut engraving contrast
  vec3 contrasted = (toned - 0.5) * uContrast + 0.5;

  // Warm parchment paper tint
  vec3 parchment = contrasted * vec3(1.03, 0.98, 0.88) + vec3(0.028, 0.018, 0.004);
  vec3 warmed = mix(contrasted, parchment, clamp(uWarmth, 0.0, 1.0));

  // Subtle normalized UV vignette and fine paper grain
  vec2 uv = vTextureCoord * uInputSize.xy / max(uOutputFrame.zw, vec2(1.0));
  vec2 centered = uv - 0.5;
  float distSq = dot(centered, centered);
  float vignette = clamp(1.0 - distSq * uVignette * 2.1, 0.45, 1.0);

  vec2 pixelPos = uv * uOutputFrame.zw;
  float grain = (hash21(floor(pixelPos)) - 0.5) * uGrain;
  float hatch = sin((pixelPos.x + pixelPos.y) * 1.15) * 0.5 * uGrain;

  vec3 result = clamp(warmed * vignette + vec3(grain + hatch * 0.35), 0.0, 1.0);
  finalColor = vec4(result * texel.a, texel.a);
}
`;

const WGSL_SOURCE = /* wgsl */ `
struct GlobalFilterUniforms {
  uInputSize: vec4<f32>,
  uInputPixel: vec4<f32>,
  uInputClamp: vec4<f32>,
  uOutputFrame: vec4<f32>,
  uGlobalFrame: vec4<f32>,
  uOutputTexture: vec4<f32>,
};

struct EngravingUniforms {
  uSepia: f32,
  uContrast: f32,
  uVignette: f32,
  uWarmth: f32,
  uGrain: f32,
};

@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler: sampler;
@group(1) @binding(0) var<uniform> engravingUniforms: EngravingUniforms;

struct VSOutput {
  @builtin(position) position: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn mainVertex(@location(0) aPosition: vec2<f32>) -> VSOutput {
  var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;
  position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
  position.y = position.y * (2.0 * gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;
  return VSOutput(vec4<f32>(position, 0.0, 1.0), aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw));
}

fn hash21(p_in: vec2<f32>) -> f32 {
  var p = fract(p_in * vec2<f32>(123.34, 456.21));
  p = p + vec2<f32>(dot(p, p + vec2<f32>(45.32)));
  return fract(p.x * p.y);
}

@fragment
fn mainFragment(@location(0) uvCoord: vec2<f32>) -> @location(0) vec4<f32> {
  let texel = textureSample(uTexture, uSampler, uvCoord);
  if (texel.a <= 0.0001) {
    return vec4<f32>(0.0);
  }

  let rgb = texel.rgb / texel.a;
  let sepia = vec3<f32>(
    dot(rgb, vec3<f32>(0.393, 0.769, 0.189)),
    dot(rgb, vec3<f32>(0.349, 0.686, 0.168)),
    dot(rgb, vec3<f32>(0.272, 0.534, 0.131))
  );
  let toned = mix(rgb, sepia, clamp(engravingUniforms.uSepia, 0.0, 1.0));
  let contrasted = (toned - 0.5) * engravingUniforms.uContrast + 0.5;
  let parchment = contrasted * vec3<f32>(1.03, 0.98, 0.88) + vec3<f32>(0.028, 0.018, 0.004);
  let warmed = mix(contrasted, parchment, clamp(engravingUniforms.uWarmth, 0.0, 1.0));

  let uv = uvCoord * gfu.uInputSize.xy / max(gfu.uOutputFrame.zw, vec2<f32>(1.0));
  let centered = uv - vec2<f32>(0.5);
  let distSq = dot(centered, centered);
  let vignette = clamp(1.0 - distSq * engravingUniforms.uVignette * 2.1, 0.45, 1.0);

  let pixelPos = uv * gfu.uOutputFrame.zw;
  let grain = (hash21(floor(pixelPos)) - 0.5) * engravingUniforms.uGrain;
  let hatch = sin((pixelPos.x + pixelPos.y) * 1.15) * 0.5 * engravingUniforms.uGrain;

  let result = clamp(warmed * vignette + vec3<f32>(grain + hatch * 0.35), vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(result * texel.a, texel.a);
}
`;

/**
 * Creates a reusable PixiJS v8 Vintage Engraving Filter (warm parchment/sepia,
 * woodcut contrast, subtle engraving grain, and soft vignette).
 */
export function createVintageEngravingFilter(options: VintageEngravingFilterOptions = {}): Filter {
  const resolved = { ...DEFAULT_OPTIONS, ...options };

  return Filter.from({
    gl: {
      vertex: defaultFilterVert,
      fragment: GL_FRAGMENT,
    },
    gpu: {
      vertex: {
        source: WGSL_SOURCE,
        entryPoint: 'mainVertex',
      },
      fragment: {
        source: WGSL_SOURCE,
        entryPoint: 'mainFragment',
      },
    },
    resources: {
      engravingUniforms: {
        uSepia: { value: resolved.sepiaAmount, type: 'f32' },
        uContrast: { value: resolved.contrast, type: 'f32' },
        uVignette: { value: resolved.vignetteStrength, type: 'f32' },
        uWarmth: { value: resolved.paperWarmth, type: 'f32' },
        uGrain: { value: resolved.engravingGrain, type: 'f32' },
      },
    },
    resolution: 'inherit',
  });
}
