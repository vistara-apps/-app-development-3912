import React from 'react';
import { Users, TrendingUp, Heart, Award } from 'lucide-react';
import AppShell from '../components/ui/AppShell';
import Card from '../components/ui/Card';
import SupplierOnboardingForm from '../components/suppliers/SupplierOnboardingForm';
import { suppliers } from '../data/mockData';

const SuppliersPage = () => {
  return (
    <AppShell>
      {/* Hero Section */}
      <section className="py-12 lg:py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
              Partner with LocalBox
            </h1>
            <p className="text-lg lg:text-xl text-text-secondary mb-12">
              Join our community of local makers and artisans. Reach new customers, 
              grow your business, and share your passion with our subscribers.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="pb-12 lg:pb-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">
                Reach New Customers
              </h3>
              <p className="text-text-secondary text-sm">
                Connect with thousands of subscribers eager to discover local products.
              </p>
            </Card>
            
            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">
                Grow Your Business
              </h3>
              <p className="text-text-secondary text-sm">
                Predictable monthly orders help you plan production and inventory.
              </p>
            </Card>
            
            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-warm-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">
                Tell Your Story
              </h3>
              <p className="text-text-secondary text-sm">
                Share your passion and craftsmanship with customers who value authenticity.
              </p>
            </Card>
            
            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">
                Quality Partnership
              </h3>
              <p className="text-text-secondary text-sm">
                We provide marketing support, fair pricing, and timely payments.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-12 lg:py-20 bg-warm-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Meet Our Partners
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Proud to work with amazing local businesses and artisans in our community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {suppliers.map((supplier) => (
              <Card key={supplier.supplierId} className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-warm-200 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-warm-600 font-bold text-lg">
                      {supplier.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary mb-1">
                      {supplier.name}
                    </h3>
                    <p className="text-text-secondary text-sm mb-2">
                      {supplier.location}
                    </p>
                    <p className="text-text-secondary text-sm">
                      {supplier.description}
                    </p>
                    <div className="mt-3">
                      <span className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">
                        {supplier.productCategories[0]}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-12 lg:py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
                Partnership Requirements
              </h2>
              <p className="text-lg text-text-secondary">
                We maintain high standards to ensure the best experience for our subscribers.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-4">
                  Product Standards
                </h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Handmade or small-batch production
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    High-quality materials and craftsmanship
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Unique or distinctive products
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Safe, legal, and properly labeled
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-4">
                  Business Requirements
                </h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Local business or artisan
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Reliable production capacity
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Proper business licensing
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Commitment to quality and deadlines
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-12 lg:py-20 bg-warm-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Apply to Join LocalBox
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Ready to share your products with our community? Fill out the application below 
              and we'll review your submission within 3-5 business days.
            </p>
          </div>
          
          <SupplierOnboardingForm />
        </div>
      </section>
    </AppShell>
  );
};

export default SuppliersPage;