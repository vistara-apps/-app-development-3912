import React from 'react';
import { MapPin } from 'lucide-react';
import Card from '../ui/Card';

const ProductCard = ({ product, variant = 'default' }) => {
  const isCompact = variant === 'compact';
  
  return (
    <Card className="group cursor-pointer hover:shadow-modal transition-all duration-300">
      <div className="aspect-square overflow-hidden">
        <div 
          className="w-full h-full bg-warm-100 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center"
        >
          <span className="text-warm-400 text-sm">
            {product.name}
          </span>
        </div>
      </div>
      
      <div className={`p-4 ${isCompact ? 'lg:p-4' : 'lg:p-6'}`}>
        <h3 className={`font-semibold text-text-primary mb-2 ${isCompact ? 'text-sm lg:text-base' : 'text-base lg:text-lg'}`}>
          {product.name}
        </h3>
        
        <p className={`text-text-secondary mb-3 ${isCompact ? 'text-xs lg:text-sm' : 'text-sm lg:text-base'}`}>
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center text-warm-600">
            <MapPin className="h-3 w-3 mr-1" />
            <span className="text-xs lg:text-sm">
              {product.supplier?.location || 'Local'}
            </span>
          </div>
          
          <span className={`font-bold text-text-primary ${isCompact ? 'text-sm' : 'text-base lg:text-lg'}`}>
            ${product.price}
          </span>
        </div>
        
        <div className="mt-2">
          <span className="text-xs text-warm-600 bg-warm-50 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;