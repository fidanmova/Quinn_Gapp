import { PlayIcon } from '@sanity/icons/Play';
import { defineField, defineType } from 'sanity';

import { isSupportedVideoUrl } from '../../../utils/video';

/** A video in a gallery: a YouTube/Vimeo link, or a file uploaded from your computer. */
export const galleryVideo = defineType({
  name: 'galleryVideo',
  title: 'Video',
  type: 'object',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'url',
      title: 'YouTube or Vimeo link',
      type: 'url',
      description:
        'Paste the video page link, e.g. https://www.youtube.com/watch?v=… or https://vimeo.com/…',
      validation: (rule) =>
        rule.custom((url) =>
          !url || isSupportedVideoUrl(url) ? true : 'Use a YouTube or Vimeo video link.',
        ),
    }),
    defineField({
      name: 'file',
      title: 'Or upload a video file',
      type: 'file',
      description:
        'MP4 works best. Large files take longer to load; keep them short or use YouTube/Vimeo.',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'poster',
      title: 'Cover image (optional)',
      type: 'mediaImage',
      description: 'Shown before an uploaded video plays.',
      hidden: ({ parent }) => !(parent as { file?: unknown } | undefined)?.file,
    }),
    defineField({ name: 'caption', type: 'string' }),
  ],
  validation: (rule) =>
    rule.custom((value) => {
      const video = value as { url?: string; file?: { asset?: unknown } } | undefined;
      const hasUrl = Boolean(video?.url);
      const hasFile = Boolean(video?.file?.asset);
      if (hasUrl && hasFile) return 'Use either a link or an uploaded file, not both.';
      return hasUrl || hasFile ? true : 'Add a YouTube/Vimeo link or upload a video file.';
    }),
  preview: {
    select: {
      url: 'url',
      caption: 'caption',
      file: 'file.asset.originalFilename',
      media: 'poster',
    },
    prepare: ({ url, caption, file, media }) => ({
      title: caption || file || url || 'Video',
      subtitle: url ? 'Video link' : 'Uploaded video',
      media: media ?? PlayIcon,
    }),
  },
});
