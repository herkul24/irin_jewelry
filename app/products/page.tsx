
import { products } from '../../lib/products';
import ProductGrid from '../../components/product-grid';
import { Badge } from '../../components/ui/badge';

interface ProductsPageProps {
  searchParams?: {
    category?: string;
    subcategory?: string;
    sale?: string;
    search?: string;
  };
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  let filteredProducts = [...products];
  let pageTitle = 'Alle Produkte';
  let pageDescription = 'Entdecken Sie unsere gesamte Kollektion exquisiter Schmuckstücke.';

  // Filter by category
  if (searchParams?.category) {
    filteredProducts = filteredProducts.filter(p => p.category === searchParams.category);
    pageTitle = `${searchParams.category} Kollektion`;
    pageDescription = `Entdecken Sie unsere ${searchParams.category} Produkte.`;
  }

  // Filter by subcategory (maps subcategory to category filtering)
  if (searchParams?.subcategory) {
    const subcategoryMapping: { [key: string]: (product: any) => boolean } = {
      'Halskette': (p) => p.name.toLowerCase().includes('collier') || p.name.toLowerCase().includes('halskette') || p.name.toLowerCase().includes('kette'),
      'Ohringe': (p) => p.name.toLowerCase().includes('ohrring') || p.name.toLowerCase().includes('ohrstecker'),
      'Ringe': (p) => p.name.toLowerCase().includes('ring'),
      'Armbänder': (p) => p.name.toLowerCase().includes('armband'),
      'Kinder': (p) => p.name.toLowerCase().includes('kinder') || p.name.toLowerCase().includes('baby')
    };
    
    if (subcategoryMapping[searchParams.subcategory]) {
      filteredProducts = filteredProducts.filter(subcategoryMapping[searchParams.subcategory]);
      pageTitle = `${searchParams.subcategory}`;
      pageDescription = `Entdecken Sie unsere ${searchParams.subcategory} Kollektion.`;
    }
  }

  // Filter by sale
  if (searchParams?.sale === 'true') {
    filteredProducts = filteredProducts.filter(p => p.isSale);
    pageTitle = 'SALE Produkte';
    pageDescription = 'Entdecken Sie unsere reduzierten Schmuckstücke zu besonderen Preisen.';
  }

  // Filter by search query
  if (searchParams?.search) {
    const searchQuery = searchParams.search.toLowerCase();
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(searchQuery) ||
      p.description.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery) ||
      p.subcategory?.toLowerCase().includes(searchQuery)
    );
    pageTitle = `Suchergebnisse für "${searchParams.search}"`;
    pageDescription = `${filteredProducts.length} Produkte gefunden für "${searchParams.search}".`;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          {searchParams?.sale === 'true' && (
            <Badge className="bg-red-500 text-white">Sale</Badge>
          )}
          {searchParams?.category && !searchParams?.subcategory && (
            <Badge variant="secondary">{searchParams.category}</Badge>
          )}
          {searchParams?.subcategory && (
            <Badge variant="secondary">{searchParams.subcategory}</Badge>
          )}
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {pageTitle}
        </h1>
        <p className="text-gray-600 text-lg">
          {pageDescription}
        </p>
      </div>

      <ProductGrid products={filteredProducts} showFilters={true} />
    </div>
  );
}
