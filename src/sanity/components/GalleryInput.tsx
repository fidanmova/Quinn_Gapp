import { UploadIcon } from '@sanity/icons/Upload';
import { Button, Card, Flex, Stack, Text } from '@sanity/ui';
import { useRef, useState } from 'react';
import { insert, setIfMissing, useClient, type ArrayOfObjectsInputProps } from 'sanity';

import { apiVersion } from '../env';

const CONCURRENCY = 3;
const newKey = () => crypto.randomUUID().replace(/-/g, '').slice(0, 12);

/**
 * Gallery list with an extra "Upload images…" button: pick many images at once
 * (or drag them onto the list, which Sanity supports natively). Uploads run a
 * few at a time and are added in the order they were selected.
 */
export function GalleryInput(props: ArrayOfObjectsInputProps) {
  const { onChange, readOnly } = props;
  const client = useClient({ apiVersion });
  const fileInput = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [failed, setFailed] = useState<string[]>([]);

  const upload = async (fileList: FileList | null) => {
    const files = [...(fileList ?? [])].filter((file) => file.type.startsWith('image/'));
    if (fileInput.current) fileInput.current.value = '';
    if (files.length === 0) return;

    setFailed([]);
    setProgress({ done: 0, total: files.length });
    const assetIds: (string | undefined)[] = new Array(files.length);
    let next = 0;
    let done = 0;

    const worker = async () => {
      while (next < files.length) {
        const index = next++;
        const file = files[index];
        if (!file) continue;
        try {
          const asset = await client.assets.upload('image', file, { filename: file.name });
          assetIds[index] = asset._id;
        } catch {
          setFailed((current) => [...current, file.name]);
        }
        setProgress({ done: ++done, total: files.length });
      }
    };
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, files.length) }, worker));

    const items = assetIds.flatMap((id) =>
      id
        ? [{ _type: 'galleryImage', _key: newKey(), asset: { _type: 'reference', _ref: id } }]
        : [],
    );
    if (items.length) onChange([setIfMissing([]), insert(items, 'after', [-1])]);
    setProgress(null);
  };

  return (
    <Stack gap={3}>
      {props.renderDefault(props)}
      <Flex gap={3} align="center" wrap="wrap">
        <Button
          icon={UploadIcon}
          mode="ghost"
          text={progress ? `Uploading ${progress.done}/${progress.total}…` : 'Upload images…'}
          disabled={readOnly || progress !== null}
          onClick={() => fileInput.current?.click()}
        />
        <Text size={1} muted>
          Select several images at once — or drag them onto the list.
        </Text>
      </Flex>
      {failed.length > 0 && (
        <Card tone="critical" padding={3} radius={2} border>
          <Text size={1}>Could not upload: {failed.join(', ')}</Text>
        </Card>
      )}
      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(event) => void upload(event.currentTarget.files)}
      />
    </Stack>
  );
}
