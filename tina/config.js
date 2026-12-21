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
    ],
  },
});
