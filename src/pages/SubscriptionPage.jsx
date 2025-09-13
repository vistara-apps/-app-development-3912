import React, { useState } from 'react';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppShell from '../components/ui/AppShell';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SubscriptionTierCard from '../components/subscription/SubscriptionTierCard';
import { subscriptionTiers } from '../data/mockData';

const SubscriptionPage = () => {
  const [selectedTier, setSelectedTier] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const handleTierSelect = (tier) => {
    setSelectedTier(tier);
    setShowCheckout(true);
  };

  const handleCheckout = () => {
    // Simulate checkout process
    setTimeout(() => {
      setOrderComplete(true);
    }, 1500);
  };

  if (orderComplete) {
    return (
      <AppShell>
        <div className="py-12 lg:py-20">
          <div className="container">
            <Card className="max-w-2xl mx-auto text-center p-8 lg:p-12">
              <CheckCircle className="h-20 w-20 text-accent mx-auto mb-6" />
              <h1 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
                Welcome to LocalBox!
              </h1>
              <p className="text-lg text-text-secondary mb-8">
                Your subscription to <strong>{selectedTier?.name}</strong> has been confirmed. 
                Your first box will arrive within 5-7 business days.
              </p>
              <div className="space-y-4">
                <Button variant="accent" size="lg" className="w-full sm:w-auto">
                  Manage Subscription
                </Button>
                <div>
                  <Button variant="ghost" asChild>
                    <Link to="/">Return to Home</Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </AppShell>
    );
  }

  if (showCheckout) {
    return (
      <AppShell>
        <div className="py-12 lg:py-20">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <Button 
                variant="ghost" 
                className="mb-6"
                onClick={() => setShowCheckout(false)}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Plans
              </Button>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-text-primary mb-6">
                    Order Summary
                  </h2>
                  
                  <Card className="p-6">
                    <div className="border-b border-warm-200 pb-4 mb-4">
                      <h3 className="font-semibold text-text-primary mb-2">
                        {selectedTier.name}
                      </h3>
                      <p className="text-text-secondary text-sm">
                        {selectedTier.description}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Monthly subscription</span>
                        <span className="text-text-primary">${selectedTier.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Shipping</span>
                        <span className="text-accent">Free</span>
                      </div>
                      <div className="border-t border-warm-200 pt-2 mt-2">
                        <div className="flex justify-between font-semibold">
                          <span className="text-text-primary">Total</span>
                          <span className="text-text-primary">${selectedTier.price}/month</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
                
                {/* Checkout Form */}
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-text-primary mb-6">
                    Delivery & Payment
                  </h2>
                  
                  <Card className="p-6">
                    <form className="space-y-6">
                      {/* Delivery Address */}
                      <div>
                        <h3 className="font-semibold text-text-primary mb-4">
                          Delivery Address
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="First Name"
                            className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                          />
                          <input
                            type="text"
                            placeholder="Last Name"
                            className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                          />
                        </div>
                        <input
                          type="text"
                          placeholder="Street Address"
                          className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent mt-4"
                        />
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                          <input
                            type="text"
                            placeholder="City"
                            className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                          />
                          <input
                            type="text"
                            placeholder="State"
                            className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                          />
                          <input
                            type="text"
                            placeholder="ZIP"
                            className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                          />
                        </div>
                      </div>
                      
                      {/* Payment */}
                      <div>
                        <h3 className="font-semibold text-text-primary mb-4">
                          Payment Information
                        </h3>
                        <input
                          type="text"
                          placeholder="Card Number"
                          className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent mb-4"
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                          />
                          <input
                            type="text"
                            placeholder="CVC"
                            className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                          />
                        </div>
                      </div>
                      
                      <Button 
                        type="button"
                        variant="accent" 
                        size="lg" 
                        className="w-full"
                        onClick={handleCheckout}
                      >
                        Complete Subscription
                      </Button>
                    </form>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      {/* Hero Section */}
      <section className="py-12 lg:py-20">
        <div className="container text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Choose Your LocalBox Subscription
          </h1>
          <p className="text-lg lg:text-xl text-text-secondary max-w-3xl mx-auto mb-12">
            Select the perfect plan for discovering amazing local products. 
            All subscriptions include free delivery and can be cancelled anytime.
          </p>
        </div>
      </section>

      {/* Subscription Tiers */}
      <section className="pb-12 lg:pb-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {subscriptionTiers.map((tier) => (
              <SubscriptionTierCard
                key={tier.id}
                tier={tier}
                onSelect={handleTierSelect}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 lg:py-20 bg-warm-50">
        <div className="container">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              How LocalBox Works
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Simple, convenient, and filled with local surprises every month.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                Choose Your Plan
              </h3>
              <p className="text-text-secondary">
                Select the subscription tier that fits your lifestyle and budget.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                We Curate
              </h3>
              <p className="text-text-secondary">
                Our team carefully selects products from local makers and artisans.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-warm-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                Enjoy & Discover
              </h3>
              <p className="text-text-secondary">
                Receive your box and discover amazing local products each month.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 lg:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
                Frequently Asked Questions
              </h2>
            </div>
            
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="font-semibold text-text-primary mb-2">
                  Can I skip a month or cancel anytime?
                </h3>
                <p className="text-text-secondary">
                  Yes! You have full control over your subscription. Skip months when you need to or cancel anytime without penalty.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-semibold text-text-primary mb-2">
                  What if I don't like something in my box?
                </h3>
                <p className="text-text-secondary">
                  We stand behind every product. If you're not satisfied with an item, contact us and we'll make it right.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-semibold text-text-primary mb-2">
                  How do you choose the products?
                </h3>
                <p className="text-text-secondary">
                  Our curation team works directly with local makers, testing products for quality and uniqueness before including them in our boxes.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
};

export default SubscriptionPage;