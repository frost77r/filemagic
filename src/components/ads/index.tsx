import AdsterraNativeBanner from './AdsterraNativeBanner';
import AdsterraBanner from './AdsterraBanner';

export const NativeAd = () => <AdsterraNativeBanner />;

export const Banner300x250 = () => (
  <AdsterraBanner adKey="507429b4b610e4515128686cb422f668" width={300} height={250} />
);

export const Banner320x50 = () => (
  <AdsterraBanner adKey="a72845cbb2acd79bca6ac93212089b8c" width={320} height={50} />
);

export const Banner728x90 = () => (
  <AdsterraBanner adKey="072a156395fd1bb983f3fe8bd73c02ab" width={728} height={90} />
);
