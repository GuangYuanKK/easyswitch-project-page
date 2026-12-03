window.PAPER = {
  "title": "EasySwitch: Flexible Reference Switching for Long-Horizon Consistent Streaming Avatars",
  "shortName": "EasySwitch",
  "authors": [
    {
      "name": "Guangyuan Li",
      "affiliations": [
        1,
        3
      ],
      "corresponding": false
    },
    {
      "name": "Shuolin Xu",
      "affiliations": [
        2,
        3
      ],
      "corresponding": false
    },
    {
      "name": "Xiaoda Yang",
      "affiliations": [
        1
      ],
      "corresponding": false
    },
    {
      "name": "Lei Zhao",
      "affiliations": [
        1
      ],
      "corresponding": true
    },
    {
      "name": "Wei Xing",
      "affiliations": [
        1
      ],
      "corresponding": false
    },
    {
      "name": "Xiaobin Hu",
      "affiliations": [
        3
      ],
      "corresponding": true
    },
    {
      "name": "Shuicheng YAN",
      "affiliations": [
        3
      ],
      "corresponding": false
    }
  ],
  "affiliations": [
    {
      "id": 1,
      "name": "Zhejiang University"
    },
    {
      "id": 2,
      "name": "Bournemouth University"
    },
    {
      "id": 3,
      "name": "National University of Singapore"
    }
  ],
  "abstract": "Although existing streaming avatar methods support continuous audio-visual generation, they still face challenges in applications such as e-commerce advertising. These applications require avatars to switch between reference subjects and faithfully reproduce them when revisited, while maintaining avatar and background consistency. However, reference subject information may be lost as temporal context evolves, and its use during generation may unintentionally alter the avatar or background, leading to long-horizon inconsistency. To address these challenges, we propose EasySwitch, which decouples persistent reference storage from content-dependent reference use. Specifically, we design a persistent reference memory that retains semantic and appearance features by reference ID across video chunks. Meanwhile, we introduce a content-adaptive reference modulator that selectively fuses these features according to the content being generated. We construct EasySwitch-bench to evaluate reference switching and revisiting. Experiments on this benchmark and two public datasets show improved reference fidelity, avatar similarity, and visual quality over the evaluated baselines. Our code will be made publicly available.",
  "figures": {
    "overview": {
      "src": "assets/figures/overview.webp",
      "png": "assets/figures/overview.png",
      "alt": "EasySwitch architecture, showing reference encoding, Persistent Reference Memory, switching and recall, and reference-conditioned streaming avatar generation.",
      "caption": "EasySwitch overview. Qwen and a VAE encode new references stored by ID in Persistent Reference Memory. A→B→A shows switching and recall. Visual and speech prompts guide generation. The Content-Adaptive Reference Modulator fuses selected reference and current H3 features. The prior chunk's final frame and audio tail support continuation.",
      "width": 7680,
      "height": 1818
    },
    "modulator": {
      "src": "assets/figures/modulator.webp",
      "png": "assets/figures/modulator.png",
      "alt": "Content-Adaptive Reference Modulator, including K/V refinement, reference attention, content gating, head-wise gain, and residual fusion.",
      "caption": "Content-Adaptive Reference Modulator. From selected reference encodings and current context, H3 computes video queries Q and reference keys/values K,V. K/V refinement, reference attention, content gating, and head-wise gain produce a reference residual. After scaling and fusion with joint attention output, the features pass through subsequent layers for few-step generation.",
      "width": 5760,
      "height": 1874
    },
    "benchmarkPipeline": {
      "src": "assets/figures/benchmark-pipeline.webp",
      "png": "assets/figures/benchmark-pipeline.png",
      "alt": "EasySwitch-bench construction pipeline from human and product reference preparation to 60-second interaction case assembly.",
      "caption": "Construction pipeline of EasySwitch-bench. Human references are prepared by cropping source photographs or photo-conditioned AI editing and are then manually screened. Product references are deduplicated, screened, and organized into groups of four, then combined with human references, interaction instructions, and narration to form 60s cases. Each case follows reference subjects A→B→C→D, with 5s entry, hold, and exit phases for each subject.",
      "width": 3840,
      "height": 3086
    },
    "benchmarkDistribution": {
      "src": "assets/figures/benchmark-distribution.webp",
      "png": "assets/figures/benchmark-distribution.png",
      "alt": "Distribution of the 1,000 EasySwitch-bench product reference images across seven primary-use categories, with a word cloud of product descriptions.",
      "caption": "Product reference distribution in EasySwitch-bench. Left: the seven primary-use categories and their subcategories for 1,000 product reference images. Right: a word cloud of product descriptions.",
      "width": 4320,
      "height": 2074
    }
  },
  "benchmark": {
    "name": "EasySwitch-bench",
    "stats": [
      {
        "value": "30",
        "label": "Human reference images"
      },
      {
        "value": "1,000",
        "label": "Product reference images"
      },
      {
        "value": "500",
        "label": "Interaction cases"
      },
      {
        "value": "6,000",
        "label": "5-second windows"
      }
    ],
    "description": "EasySwitch-bench evaluates the entry, sustained presentation, exit, and switching of reference subjects during continuous product interactions with streaming avatars. Each 60-second case follows four distinct products through entry, hold, and exit phases.",
    "durationSeconds": 60,
    "windowsPerCase": 12,
    "windowDurationSeconds": 5,
    "sequence": [
      "A",
      "B",
      "C",
      "D"
    ],
    "sequenceText": "A → B → C → D",
    "subjectDurationSeconds": 15,
    "phases": [
      {
        "name": "Entry",
        "durationSeconds": 5
      },
      {
        "name": "Hold",
        "durationSeconds": 5
      },
      {
        "name": "Exit",
        "durationSeconds": 5
      }
    ],
    "categories": [
      {
        "name": "Kitchen & Dining",
        "count": 479
      },
      {
        "name": "Home & Living",
        "count": 319
      },
      {
        "name": "Textiles & Wear",
        "count": 76
      },
      {
        "name": "Outdoors & Gardening",
        "count": 39
      },
      {
        "name": "Toys & Learning",
        "count": 36
      },
      {
        "name": "Electronics",
        "count": 33
      },
      {
        "name": "Personal Care",
        "count": 18
      }
    ],
    "revisit": {
      "durationSeconds": 120,
      "cases": 500,
      "sequence": [
        "A",
        "B",
        "C",
        "D",
        "A",
        "B",
        "C",
        "D"
      ],
      "sequenceText": "A → B → C → D → A → B → C → D",
      "subjectDurationSeconds": 15,
      "description": "The 120-second revisiting evaluation uses the same 500 cases. Four subjects are presented during the first 60 seconds and revisited in the same order during the next 60 seconds, with each stage lasting 15 seconds."
    }
  }
};
