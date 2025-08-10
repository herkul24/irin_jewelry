
import { notFound } from 'next/navigation';
import { products } from '../../../lib/products';
import ProductDetails from '../../../components/product-details';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return products.map((product) => ({
    id: encodeURIComponent(product.id),
  }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const decodedId = decodeURIComponent(params.id);
  const product = products.find(p => p.id === decodedId);

  if (!product) {
    notFound();
  }

  // Get related products (same category, excluding current product)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ProductDetails product={product} relatedProducts={relatedProducts} />
    </div>
  );
}
