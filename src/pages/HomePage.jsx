import React from 'react';
import { ArrowRight, Star, Users, Truck, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppShell from '../components/ui/AppShell';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ProductCard from '../components/products/ProductCard';
import { featuredProducts, themedBoxes } from '../data/mockData';

const HomePage = () => {
  return (
    <AppShell>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 lg:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary mb-6">
                Discover the{' '}
                <span className="text-accent">Best</span>{' '}
                of Your Local Community
              </h1>
              <p className="text-lg lg:text-xl text-text-secondary mb-8 leading-relaxed">
                Curated subscription boxes featuring handcrafted products from local artisans and small businesses in your area.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="accent" size="lg" asChild>
                  <Link to="/subscription">
                    Start Your Subscription
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-warm-100 to-warm-200 rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 bg-accent rounded-xl flex items-center justify-center mb-4 mx-auto">
                    <Heart className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    LocalBox
                  </h3>
                  <p className="text-text-secondary">
                    Curated with love from your community
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 lg:py-20 bg-warm-50">
        <div className="container">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Why Choose LocalBox?
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              We connect you with the amazing creators in your community while supporting local businesses.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <Card className="text-center p-6 lg:p-8">
              <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mx-auto mb-6">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                Curated Excellence
              </h3>
              <p className="text-text-secondary">
                Every product is carefully selected for quality, uniqueness, and local authenticity.
              </p>
            </Card>
            
            <Card className="text-center p-6 lg:p-8">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                Support Local
              </h3>
              <p className="text-text-secondary">
                Direct support for small businesses and artisans in your community.
              </p>
            </Card>
            
            <Card className="text-center p-6 lg:p-8 md:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 bg-warm-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                Fresh & Fast
              </h3>
              <p className="text-text-secondary">
                Local delivery means fresher products and faster shipping.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 lg:py-20">
        <div className="container">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Featured Local Products
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Discover some of the amazing products you might find in your LocalBox.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.productId} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Themed Boxes Section */}
      <section className="py-12 lg:py-20 bg-warm-50">
        <div className="container">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Themed Discovery Boxes
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Each month brings a new carefully curated theme to delight and surprise you.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {themedBoxes.map((box) => (
              <Card key={box.boxId} className="overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-warm-200 to-warm-300 flex items-center justify-center">
                  <span className="text-warm-600 font-medium">
                    {box.theme}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    {box.theme}
                  </h3>
                  <p className="text-text-secondary text-sm lg:text-base">
                    {box.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 lg:py-20">
        <div className="container">
          <Card variant="featured" className="text-center p-8 lg:p-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Ready to Discover Your Community?
            </h2>
            <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              Join thousands of subscribers who are already supporting local businesses and discovering amazing products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="lg" asChild>
                <Link to="/subscription">
                  Choose Your Plan
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/suppliers">For Local Makers</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </AppShell>
  );
};

export default HomePage;