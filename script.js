const featured = [
  {
    title: "SwiftFXAI Main Site",
    badge: "Platform",
    description: "Main entry point for AI video generation, AI image generation, and effect workflows.",
    url: "https://swiftfxai.com/",
  },
  {
    title: "Text to Video",
    badge: "Popular",
    description: "Prompt-first AI video generation for ads, social clips, and product storytelling.",
    url: "https://swiftfxai.com/text-to-video",
  },
  {
    title: "Image to Video",
    badge: "Popular",
    description: "Reference-led animation workflow for still images, portrait motion, and product clips.",
    url: "https://swiftfxai.com/image-to-video",
  },
  {
    title: "Image Effects",
    badge: "SEO",
    description: "Long-tail effect pages for style transformations and creator-focused discovery.",
    url: "https://swiftfxai.com/image-effects",
  },
];

const workflows = [
  {
    title: "Text to Video",
    badge: "Video",
    description: "Create short-form marketing videos and concept clips from prompts.",
    url: "https://swiftfxai.com/text-to-video",
  },
  {
    title: "Image to Video",
    badge: "Video",
    description: "Animate a still image into motion with reference-guided workflows.",
    url: "https://swiftfxai.com/image-to-video",
  },
  {
    title: "AI Image Generator",
    badge: "Image",
    description: "Generate product visuals, portraits, and creative assets in one workspace.",
    url: "https://swiftfxai.com/ai-image-generator",
  },
  {
    title: "Text to Image",
    badge: "Image",
    description: "Turn prompts into visuals for ads, landing pages, and social publishing.",
    url: "https://swiftfxai.com/text-to-image",
  },
  {
    title: "Image to Image",
    badge: "Edit",
    description: "Use reference images to restyle, improve, or iterate on existing visuals.",
    url: "https://swiftfxai.com/image-to-image",
  },
  {
    title: "Video Models",
    badge: "Models",
    description: "Browse AI video model options for different speed and quality tradeoffs.",
    url: "https://swiftfxai.com/video-models",
  },
];

const effects = [
  {
    title: "Video Effects",
    badge: "Effects",
    description: "Effect-first workflows for creator trends and motion transformations.",
    url: "https://swiftfxai.com/video-effects",
  },
  {
    title: "Image Effects",
    badge: "Effects",
    description: "Template-style image transformations built for reusable search demand.",
    url: "https://swiftfxai.com/image-effects",
  },
  {
    title: "AI Hug",
    badge: "Trend",
    description: "Generate hugging clips from reference photos with creator-friendly motion.",
    url: "https://swiftfxai.com/video-effects/ai-hug",
  },
  {
    title: "AI Kissing",
    badge: "Trend",
    description: "Turn portraits into stylized kissing scenes with guided video generation.",
    url: "https://swiftfxai.com/video-effects/ai-kissing",
  },
  {
    title: "AI Old Photo Animation",
    badge: "Trend",
    description: "Animate old photos into moving portraits and memory-style clips.",
    url: "https://swiftfxai.com/video-effects/ai-old-photo-animation",
  },
  {
    title: "Ghibli AI Generator",
    badge: "Style",
    description: "Apply a popular stylized effect for illustration-led image generation.",
    url: "https://swiftfxai.com/image-effects/ghibli-ai-generator",
  },
];

const directory = [
  {
    name: "SwiftFXAI",
    category: "AI Creative Platform",
    focus: "AI video generation, AI image generation, effects",
    url: "https://swiftfxai.com/",
  },
  {
    name: "Text to Video",
    category: "AI Video Generator",
    focus: "Prompt-to-video workflow",
    url: "https://swiftfxai.com/text-to-video",
  },
  {
    name: "Image to Video",
    category: "AI Video Generator",
    focus: "Reference image animation",
    url: "https://swiftfxai.com/image-to-video",
  },
  {
    name: "AI Image Generator",
    category: "AI Image Generator",
    focus: "Prompt-based image generation",
    url: "https://swiftfxai.com/ai-image-generator",
  },
  {
    name: "Video Effects",
    category: "AI Effects",
    focus: "Trend-led motion effects",
    url: "https://swiftfxai.com/video-effects",
  },
  {
    name: "Image Effects",
    category: "AI Effects",
    focus: "Stylized image transformations",
    url: "https://swiftfxai.com/image-effects",
  },
];

function renderList(selector, items) {
  const container = document.querySelector(selector);
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <article class="card">
        <span class="tag">${item.badge}</span>
        <h3><a href="${item.url}" target="_blank" rel="noreferrer">${item.title}</a></h3>
        <p>${item.description}</p>
      </article>
    `
    )
    .join("");
}

function renderFeatured(selector, items) {
  const container = document.querySelector(selector);
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <a class="feature-card" href="${item.url}" target="_blank" rel="noreferrer">
        <span class="tag">${item.badge}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </a>
    `
    )
    .join("");
}

function renderDirectory(selector, items) {
  const container = document.querySelector(selector);
  if (!container) return;

  container.innerHTML = `
    <div class="directory-head">
      <span>Page</span>
      <span>Category</span>
      <span>Use case</span>
      <span>Link</span>
    </div>
    ${items
      .map(
        (item) => `
        <div class="directory-row">
          <strong>${item.name}</strong>
          <span>${item.category}</span>
          <span>${item.focus}</span>
          <a href="${item.url}" target="_blank" rel="noreferrer">Open</a>
        </div>
      `
      )
      .join("")}
  `;
}

renderFeatured('[data-list="featured"]', featured);
renderList('[data-list="workflows"]', workflows);
renderList('[data-list="effects"]', effects);
renderDirectory('[data-list="directory"]', directory);
