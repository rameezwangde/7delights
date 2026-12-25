import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "home",
        label: "Home Page",
        path: "content/home",
        format: "json",
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
          router: () => "/",
        },
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero Section",
            fields: [
              {
                type: "string",
                name: "eyebrow",
                label: "Eyebrow Text",
              },
              {
                type: "string",
                name: "titleLine1",
                label: "Title Line 1",
              },
              {
                type: "string",
                name: "titleLine2",
                label: "Title Line 2 (Script)",
              },
              {
                type: "string",
                name: "titleLine3",
                label: "Title Line 3",
              },
              {
                type: "string",
                name: "subtitle",
                label: "Subtitle",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "primaryButtonText",
                label: "Primary Button Text",
              },
              {
                type: "string",
                name: "secondaryButtonText",
                label: "Secondary Button Text",
              },
              {
                type: "string",
                name: "phoneNumber",
                label: "Phone Number",
              },
              {
                type: "image",
                name: "heroImage",
                label: "Hero Image",
              },
            ],
          },
          {
            type: "object",
            name: "about",
            label: "About Section",
            fields: [
              { type: "string", name: "eyebrow", label: "Eyebrow Text" },
              { type: "string", name: "titleLine1", label: "Title Line 1" },
              { type: "string", name: "titleLine2", label: "Title Line 2 (Script)" },
              { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
              { type: "image", name: "image", label: "About Collage Image" },
            ],
          },
          {
            type: "object",
            name: "cta",
            label: "CTA Section",
            fields: [
              { type: "string", name: "eyebrow", label: "Eyebrow Text" },
              { type: "string", name: "titleLine1", label: "Title Line 1" },
              { type: "string", name: "titleLine2", label: "Title Line 2 (Script)" },
            ],
          },
          {
            type: "object",
            name: "services",
            label: "Services Section",
            fields: [
              { type: "string", name: "eyebrow", label: "Eyebrow Text" },
              { type: "string", name: "titlePrefix", label: "Title Prefix" },
              { type: "string", name: "titleHighlight", label: "Title Highlight (Script)" },
              { type: "string", name: "titleSuffix", label: "Title Suffix" },
            ],
          },
          {
            type: "object",
            name: "whyChooseUs",
            label: "Why Choose Us Section",
            fields: [
              { type: "string", name: "eyebrow", label: "Eyebrow Text" },
              { type: "string", name: "title", label: "Section Title" },
              { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "activities",
            label: "Activities Section",
            fields: [
              { type: "string", name: "eyebrow", label: "Eyebrow Text" },
              { type: "string", name: "title", label: "Section Title" },
              { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "howWeWork",
            label: "How We Work Section",
            fields: [
              { type: "string", name: "eyebrow", label: "Eyebrow Text" },
              { type: "string", name: "title", label: "Section Title" },
              { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "footer",
            label: "Footer",
            fields: [
              { type: "string", name: "tagline", label: "Tagline", ui: { component: "textarea" } },
              { type: "string", name: "phone", label: "Phone Number" },
              { type: "string", name: "email", label: "Email Address" },
              { type: "string", name: "address", label: "Address", ui: { component: "textarea" } },
              { type: "string", name: "copyright", label: "Copyright Text" },
            ],
          },
        ],
      },
      {
        name: "aboutPage",
        label: "About Us Page",
        path: "content/about",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => "/about",
        },
        fields: [
          { type: "string", name: "eyebrow", label: "Eyebrow Text" },
          { type: "string", name: "title", label: "Page Title" },
          { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
          { type: "image", name: "heroImage", label: "Banner Image" },
          { type: "string", name: "description", label: "Main Content", ui: { component: "textarea" } },
        ],
      },
      {
        name: "page",
        label: "Pages",
        path: "content/pages",
        format: "json",
        fields: [
          { type: "string", name: "title", label: "Page Title", isTitle: true, required: true },
          { type: "string", name: "eyebrow", label: "Eyebrow Text" },
          { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
          { type: "image", name: "heroImage", label: "Banner Image" },
          { type: "string", name: "description", label: "Main Content", ui: { component: "textarea" } },
        ],
      },
      {
        name: "servicesPage",
        label: "Services Page",
        path: "content/services",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => "/services",
        },
        fields: [
          { type: "string", name: "eyebrow", label: "Eyebrow Text" },
          { type: "string", name: "titlePrefix", label: "Title Prefix" },
          { type: "string", name: "titleHighlight", label: "Title Highlight (Script)" },
          { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
        ],
      },
      {
        name: "blogPage",
        label: "Blog Page",
        path: "content/blog",
        format: "json",
        ui: { allowedActions: { create: false, delete: false }, router: () => "/blog" },
        fields: [
          { type: "string", name: "eyebrow", label: "Eyebrow Text" },
          { type: "string", name: "title", label: "Page Title" },
          { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
        ],
      },
      {
        name: "galleryPage",
        label: "Gallery Page",
        path: "content/gallery",
        format: "json",
        ui: { allowedActions: { create: false, delete: false }, router: () => "/gallery" },
        fields: [
          { type: "string", name: "eyebrow", label: "Eyebrow Text" },
          { type: "string", name: "title", label: "Page Title" },
          { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
        ],
      },
      {
        name: "videosPage",
        label: "Videos Page",
        path: "content/videos",
        format: "json",
        ui: { allowedActions: { create: false, delete: false }, router: () => "/videos" },
        fields: [
          { type: "string", name: "eyebrow", label: "Eyebrow Text" },
          { type: "string", name: "title", label: "Page Title" },
          { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
          {
            type: "object",
            name: "videos",
            label: "Video Links",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.title || "New Video" }),
            },
            fields: [
              { type: "string", name: "title", label: "Video Title", required: true },
              { type: "string", name: "youtubeUrl", label: "YouTube Embed / Link URL", required: true },
            ],
          },
        ],
      },
      {
        name: "contactPage",
        label: "Contact Page",
        path: "content/contact",
        format: "json",
        ui: { allowedActions: { create: false, delete: false }, router: () => "/contact" },
        fields: [
          { type: "string", name: "eyebrow", label: "Eyebrow Text" },
          { type: "string", name: "title", label: "Page Title" },
          { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
        ],
      },
      {
        name: "servicePages",
        label: "All Service & Activity Pages (85)",
        path: "content/service-pages",
        format: "json",
        fields: [
          { type: "string", name: "title", label: "Page Title", isTitle: true, required: true },
          { type: "string", name: "eyebrow", label: "Eyebrow Text" },
          { type: "string", name: "subtitle", label: "Subtitle", ui: { component: "textarea" } },
          { type: "image", name: "bannerImage", label: "Banner Image" },
          { type: "string", name: "description", label: "Main Content", ui: { component: "textarea" } },
        ],
      },
    ],
  },
});
