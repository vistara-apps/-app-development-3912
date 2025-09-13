import React from 'react';
import { Check, Star } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const SubscriptionTierCard = ({ tier, onSelect }) => {
  return (
    <Card 
      variant={tier.popular ? 'featured' : 'default'}
      className="relative h-full flex flex-col"
    >
      {tier.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
            <Star className="h-3 w-3 mr-1 fill-current" />
            Most Popular
          </div>
        </div>
      )}
      
      <div className="p-6 lg:p-8 flex-1 flex flex-col">
        <div className="text-center mb-6">
          <h3 className="text-xl lg:text-2xl font-bold text-text-primary mb-2">
            {tier.name}
          </h3>
          <div className="flex items-baseline justify-center mb-4">
            <span className="text-3xl lg:text-4xl font-bold text-text-primary">
              ${tier.price}
            </span>
            <span className="text-text-secondary ml-1">/month</span>
          </div>
          <p className="text-text-secondary text-sm lg:text-base">
            {tier.description}
          </p>
        </div>
        
        <div className="flex-1">
          <ul className="space-y-3 mb-8">
            {tier.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <Check className="h-5 w-5 text-accent mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-text-primary text-sm lg:text-base">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
        
        <Button
          variant={tier.popular ? 'accent' : 'primary'}
          size="lg"
          className="w-full"
          onClick={() => onSelect(tier)}
        >
          Choose {tier.name}
        </Button>
      </div>
    </Card>
  );
};

export default SubscriptionTierCard;