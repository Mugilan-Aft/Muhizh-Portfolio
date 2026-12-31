import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },
  singletons: {
    siteSettings: singleton({
      label: 'Site Settings',
      path: 'src/content/site-settings',
      format: { data: 'json' },
      schema: {
        name: fields.text({ label: 'Name / Studio', defaultValue: 'BOWLIE STUDIO' }),
        tagline: fields.text({ label: 'Tagline', defaultValue: 'STICK WITH IDEAS THAT MATTER' }),
        role: fields.text({ label: 'What I Do', defaultValue: 'Creative Developer & Motion Designer' }),
        cornerCaption: fields.text({ label: 'Top-Left Caption', defaultValue: 'CRAFTED WITH PAPER, CODE & MOTION' }),
        heroLine1: fields.text({ label: 'Hero Title Line 1', defaultValue: 'CRAFT' }),
        heroLine2: fields.text({ label: 'Hero Title Line 2', defaultValue: 'BY HAND' }),
        heroKickerLeft: fields.text({ label: 'Hero Kicker Left', defaultValue: 'MADE' }),
        heroKickerRight: fields.text({ label: 'Hero Kicker Right', defaultValue: 'TO STICK' }),
        scrapbookStatement: fields.text({
          label: 'Cardboard Statement',
          multiline: true,
          defaultValue: 'TIGHT DEADLINES, COMPLEX INTERACTIONS, WILD IDEAS. WE MAKE THEM STICK.',
        }),
        marqueeText: fields.text({
          label: 'Wavy Marquee Text',
          defaultValue: 'BUILT TO HOLD WHEN THE WEB GETS BORING',
        }),
        giantKicker: fields.text({ label: 'Giant Scroll Kicker', defaultValue: 'WHY WE BUILD' }),
        giantHeadline: fields.text({ label: 'Giant Scroll Headline', defaultValue: "WE'RE HERE FOR THE TACTILE WEB." }),
        giantWords: fields.array(
          fields.object({
            prefix: fields.text({ label: 'Prefix', defaultValue: 'TO' }),
            word: fields.text({ label: 'Word' }),
            note: fields.text({ label: 'Handwritten Note' }),
          }),
          { label: 'Giant Scroll Words', itemLabel: (props) => `${props.fields.prefix.value} ${props.fields.word.value}` }
        ),
        closingHeadline: fields.text({ label: 'Closing Card Headline', defaultValue: "LET'S MAKE IT STICK!" }),
        closingSubline: fields.text({ label: 'Closing Card Subline', defaultValue: 'For every pixel that matters.' }),
        footerLine: fields.text({ label: 'Footer Headline', defaultValue: 'STICK BY YOU' }),
        copyright: fields.text({ label: 'Copyright Line', defaultValue: 'Copyright © 2026 Bowlie Studio' }),
        blogEnabled: fields.checkbox({ label: 'Enable Blog', defaultValue: true }),
        instagram: fields.text({ label: 'Instagram URL', defaultValue: 'https://instagram.com' }),
        facebook: fields.text({ label: 'Facebook URL', defaultValue: 'https://facebook.com' }),
        email: fields.text({ label: 'Contact Email', defaultValue: 'hello@bowlie.studio' }),
        phone: fields.text({ label: 'Contact Phone', defaultValue: '+1 555 019 2834' }),
        formRecipient: fields.text({ label: 'Form Recipient Email', defaultValue: 'hello@bowlie.studio' }),
        seoTitle: fields.text({ label: 'SEO Title', defaultValue: 'Bowlie Studio — Creative Portfolio' }),
        seoDescription: fields.text({
          label: 'SEO Description',
          defaultValue: 'Tactile paper-craft portfolio of interactive web experiences, 3D motion, and design systems.',
        }),
      },
    }),
    aboutPage: singleton({
      label: 'About Page',
      path: 'src/content/about-page',
      format: { data: 'json' },
      schema: {
        heroLine1: fields.text({ label: 'About Hero Line 1', defaultValue: 'PAPER' }),
        heroLine2: fields.text({ label: 'About Hero Line 2', defaultValue: 'CRAFTED' }),
        reasonTitle: fields.text({ label: 'Reason Title', defaultValue: 'BECAUSE DIGITAL SHOULD FEEL REAL' }),
        graphStatement: fields.text({
          label: 'Graph Paper Statement',
          multiline: true,
          defaultValue: 'EVERY PROJECT STARTS WITH SCISSORS, SKETCHES, AND UNRULY EXPERIMENTS BEFORE A SINGLE LINE OF CODE.',
        }),
        waveText: fields.text({
          label: 'Wave Section Text',
          defaultValue: 'DESIGNED IN LAYERS • ANIMATED WITH CARE • BUILT FOR HUMANS',
        }),
        waveLabels: fields.array(fields.text({ label: 'Label' }), {
          label: 'Wave Labels (4)',
          itemLabel: (p) => p.value || 'Label',
        }),
        ctaTitle: fields.text({ label: 'Bottom CTA Title', defaultValue: 'SEE THE WORK' }),
      },
    }),
  },
  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'name',
      path: 'src/content/projects/*',
      format: { data: 'json' },
      schema: {
        name: fields.slug({ name: { label: 'Project Name' } }),
        order: fields.integer({ label: 'Display Order', defaultValue: 1 }),
        themeSlot: fields.select({
          label: 'Color Theme',
          options: [
            { label: '1 - Orange', value: 'orange' },
            { label: '2 - Sky', value: 'sky' },
            { label: '3 - Coral', value: 'coral' },
            { label: '4 - Indigo', value: 'indigo' },
            { label: '5 - Lime', value: 'lime' },
            { label: '6 - Yellow', value: 'yellow' },
          ],
          defaultValue: 'orange',
        }),
        describingWord: fields.text({ label: 'Describing Word (after THE)', defaultValue: 'CREATIVE' }),
        role: fields.text({ label: 'Role', defaultValue: 'Design & Engineering' }),
        tools: fields.array(fields.text({ label: 'Tool / Skill' }), { label: 'Tags (Role/Tools/Year)' }),
        year: fields.text({ label: 'Year', defaultValue: '2026' }),
        liveUrl: fields.text({ label: 'Optional Live URL', defaultValue: '' }),
        summary: fields.text({ label: 'Slider Summary', multiline: true }),
        originStatement: fields.text({ label: 'Detail Origin Statement', multiline: true }),
        coverImage: fields.text({ label: 'Cover Image Path', defaultValue: '/placeholders/project-1.svg' }),
        squareImages: fields.array(fields.text({ label: 'Square Image Path' }), { label: 'Two Square Images' }),
        reelImages: fields.array(fields.text({ label: 'Reel Image Path' }), { label: 'Reel Images (4-8)' }),
        variants: fields.array(
          fields.object({
            title: fields.text({ label: 'Variant Title' }),
            subtitle: fields.text({ label: 'Variant Subtitle' }),
            image: fields.text({ label: 'Image Path' }),
            chips: fields.array(fields.text({ label: 'Chip' }), { label: 'Chips' }),
          }),
          { label: 'Variants (2-3)', itemLabel: (p) => p.fields.title.value || 'Variant' }
        ),
        superPowers: fields.array(
          fields.object({
            title: fields.text({ label: 'Power Title' }),
            description: fields.text({ label: 'Power Description', multiline: true }),
          }),
          { label: 'Super Powers (3)', itemLabel: (p) => p.fields.title.value || 'Power' }
        ),
      },
    }),
    posts: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'body' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'News', value: 'news' },
            { label: 'Event', value: 'event' },
          ],
          defaultValue: 'news',
        }),
        date: fields.text({ label: 'Date (YYYY-MM-DD)', defaultValue: '2026-12-15' }),
        note: fields.text({ label: 'Handwritten Note', defaultValue: 'studio dispatch' }),
        coverImage: fields.text({ label: 'Cover Image Path', defaultValue: '/placeholders/project-2.svg' }),
        excerpt: fields.text({ label: 'Excerpt', multiline: true }),
        body: fields.mdx({ label: 'Article Body' }),
      },
    }),
  },
});
