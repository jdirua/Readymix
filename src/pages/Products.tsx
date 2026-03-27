import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCollection } from '../hooks/useFirestore';
import type { Product } from '../types';
import Spinner from '../components/Spinner';
import { Check } from 'lucide-react';

const categories = ["All Products", "Ready-Mixed Concrete", "Aggregates & Materials", "Concrete Blocks"];

const strengthGuide = [
  {
    range: "10-25 MPa",
    level: "Residential",
    applications: "Foundations, driveways, footpaths, house slabs",
    color: "bg-green-500",
    progress: "40%"
  },
  {
    range: "25-35 MPa",
    level: "Commercial",
    applications: "Suspended slabs, car parks, warehouse floors",
    color: "bg-yellow-500",
    progress: "70%"
  },
  {
    range: "35-40+ MPa",
    level: "Industrial & Heavy-Duty",
    applications: "Heavy machine foundations, high-rise buildings, wharves",
    color: "bg-red-500",
    progress: "100%"
  },
];

const Products = () => {
  const { data: products, loading } = useCollection<Product>('products');
  const [selectedCategory, setSelectedCategory] = useState("All Products");

  const filteredProducts = selectedCategory === "All Products"
    ? products
    : products?.filter(p => p.category === selectedCategory);

  return (
    <div className="animate-fadeIn">
       {/* Page Header */}
      <section className="bg-gray-800 text-white text-center py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Products</h1>
          <p className="text-lg mt-2">Solutions for every construction need, from large-scale infrastructure to residential projects.</p>
        </div>
      </section>

      {/* Category Filters */}
      <div className="bg-white sticky top-16 z-20 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center space-x-2 md:space-x-4 py-4 overflow-x-auto">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full whitespace-nowrap transition-colors duration-300 ${
                  selectedCategory === category
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}>
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          {loading ? (
            <Spinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts?.map(product => (
                <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
                  <div className="p-6 flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-gray-800">{product.name}</h3>
                      {product.strength && (
                        <span className="bg-secondary text-white text-sm font-semibold px-3 py-1 rounded-full whitespace-nowrap">{product.strength} MPa</span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="mb-4">
                        <h4 className="font-bold text-gray-700 mb-2">Typical Applications:</h4>
                        <ul className="space-y-2">
                          {product.applications.map((app, i) => (
                              <li key={i} className="flex items-center">
                                <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                                <span className="text-gray-600">{app}</span>
                              </li>
                          ))}
                        </ul>
                    </div>
                  </div>
                  <div className="p-6 bg-gray-50">
                    <Link to="/quote" className="btn-primary w-full text-center block">Request Quote</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Concrete Strength Guide */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Concrete Strength Guide</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Understand the right concrete strength for your project. We measure strength in Megapascals (MPa).</p>
          </div>
          <div className="space-y-8 max-w-4xl mx-auto">
            {strengthGuide.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-1">
                    <h3 className="text-xl font-bold text-gray-800">{item.level}</h3>
                    <span className="font-semibold text-primary">{item.range}</span>
                </div>
                 <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                  <div className={`${item.color} h-4 rounded-full`} style={{ width: item.progress }}></div>
                </div>
                <p className="text-sm text-gray-600"><strong>Typical Uses:</strong> {item.applications}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
