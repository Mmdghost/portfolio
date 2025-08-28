import { PortableText } from '@portabletext/react';

export default function SanityPostBody({ value }: { value: any }) {
  return (
    <div className="prose prose-invert max-w-none">
      <PortableText value={value} />
    </div>
  );
}
