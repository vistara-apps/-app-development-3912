import React from 'react';
import { Heart, Users, Leaf, Award } from 'lucide-react';
import AppShell from '../components/ui/AppShell';
import Card from '../components/ui/Card';

const AboutPage = () => {
  return (
    <AppShell>
      {/* Hero Section */}
      <section className="py-12 lg:py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
              Our Story
            </h1>
            <p className="text-lg lg:text-xl text-text-secondary mb-12">
              LocalBox was founded on a simple belief: local communities are filled with 
              incredible makers and artisans whose work deserves to be discovered and celebrated.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="pb-12 lg:pb-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
                Connecting Communities Through Craft
              </h2>
              <p className="text-text-secondary text-base lg:text-lg mb-6 leading-relaxed">
                We started LocalBox because we saw amazing local businesses struggling to reach 
                customers beyond their immediate neighborhood. At the same time, we met people 
                who wanted to support local makers but didn't know where to find them.
              </p>
              <p className="text-text-secondary text-base lg:text-lg leading-relaxed">
                LocalBox bridges that gap, creating meaningful connections between local artisans 
                and customers who value quality, authenticity, and community.
              </p>
            </div>
            
            <div className="aspect-square bg-gradient-to-br from-warm-100 to-warm-200 rounded-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <Heart className="h-16 w-16 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-primary">
                  Made with Love
                </h3>
                <p className="text-text-secondary">
                  Every product tells a story
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 lg:py-20 bg-warm-50">
        <div className="container">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Our Values
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Everything we do is guided by our commitment to community, quality, and sustainability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-3">
                Community First
              </h3>
              <p className="text-text-secondary text-sm">
                We prioritize local businesses and the communities they serve in everything we do.
              </p>
            </Card>
            
            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-3">
                Quality Standards
              </h3>
              <p className="text-text-secondary text-sm">
                Every product is carefully vetted for quality, uniqueness, and craftsmanship.
              </p>
            </Card>
            
            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-3">
                Sustainability
              </h3>
              <p className="text-text-secondary text-sm">
                Supporting local reduces transportation and promotes sustainable business practices.
              </p>
            </Card>
            
            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-warm-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-3">
                Authentic Stories
              </h3>
              <p className="text-text-secondary text-sm">
                We share the stories behind each product and the passionate people who make them.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-12 lg:py-20">
        <div className="container">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Our Impact
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Together with our community, we're making a real difference in supporting local businesses.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <Card className="text-center p-6">
              <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">
                150+
              </div>
              <div className="text-text-primary font-medium mb-1">
                Local Partners
              </div>
              <div className="text-text-secondary text-sm">
                Artisans and small businesses in our network
              </div>
            </Card>
            
            <Card className="text-center p-6">
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                5,000+
              </div>
              <div className="text-text-primary font-medium mb-1">
                Happy Subscribers
              </div>
              <div className="text-text-secondary text-sm">
                Customers discovering local products monthly
              </div>
            </Card>
            
            <Card className="text-center p-6">
              <div className="text-3xl lg:text-4xl font-bold text-warm-600 mb-2">
                $500K+
              </div>
              <div className="text-text-primary font-medium mb-1">
                Revenue Generated
              </div>
              <div className="text-text-secondary text-sm">
                Direct revenue for local businesses
              </div>
            </Card>
            
            <Card className="text-center p-6">
              <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">
                95%
              </div>
              <div className="text-text-primary font-medium mb-1">
                Satisfaction Rate
              </div>
              <div className="text-text-secondary text-sm">
                Subscribers who love their monthly boxes
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 lg:py-20 bg-warm-50">
        <div className="container">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Meet the Team
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              A passionate group of local enthusiasts dedicated to celebrating community craftsmanship.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
            <Card className="text-center p-6">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">SA</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-1">
                Sarah Anderson
              </h3>
              <div className="text-accent font-medium mb-3">Founder & CEO</div>
              <p className="text-text-secondary text-sm">
                Former local shop owner with a passion for connecting communities through craft.
              </p>
            </Card>
            
            <Card className="text-center p-6">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">MJ</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-1">
                Marcus Johnson
              </h3>
              <div className="text-primary font-medium mb-3">Head of Curation</div>
              <p className="text-text-secondary text-sm">
                Artisan and curator with 15+ years of experience in handcrafted goods.
              </p>
            </Card>
            
            <Card className="text-center p-6 md:col-span-2 lg:col-span-1">
              <div className="w-20 h-20 bg-warm-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">LC</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-1">
                Lisa Chen
              </h3>
              <div className="text-warm-600 font-medium mb-3">Operations Director</div>
              <p className="text-text-secondary text-sm">
                Logistics expert ensuring every box is perfectly curated and delivered on time.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </AppShell>
  );
};

export default AboutPage;