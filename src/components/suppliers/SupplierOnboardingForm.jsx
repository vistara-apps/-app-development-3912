import React, { useState } from 'react';
import { Upload, CheckCircle } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const SupplierOnboardingForm = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    location: '',
    description: '',
    categories: [],
    experience: '',
    productSamples: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  
  const categories = [
    'Food & Beverage',
    'Bath & Body',
    'Home & Living',
    'Arts & Crafts',
    'Clothing & Accessories',
    'Health & Wellness'
  ];
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleCategoryChange = (category) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Supplier application:', formData);
    setSubmitted(true);
  };
  
  if (submitted) {
    return (
      <Card className="max-w-2xl mx-auto text-center p-8 lg:p-12">
        <CheckCircle className="h-16 w-16 text-accent mx-auto mb-6" />
        <h2 className="text-2xl lg:text-3xl font-bold text-text-primary mb-4">
          Application Submitted!
        </h2>
        <p className="text-text-secondary text-base lg:text-lg mb-8">
          Thank you for your interest in joining LocalBox. We'll review your application 
          and get back to you within 3-5 business days.
        </p>
        <Button variant="accent" onClick={() => setSubmitted(false)}>
          Submit Another Application
        </Button>
      </Card>
    );
  }
  
  return (
    <Card className="max-w-2xl mx-auto">
      <div className="p-6 lg:p-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
          Join Our Maker Network
        </h2>
        <p className="text-text-secondary mb-8">
          Tell us about your business and products. We're excited to learn more about what you create!
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Business Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Business Name *
              </label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="Your business name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Contact Name *
              </label>
              <input
                type="text"
                name="contactName"
                value={formData.contactName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="Your full name"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="contact@yourbusiness.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="(555) 123-4567"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Business Location *
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              placeholder="City, State"
            />
          </div>
          
          {/* Product Categories */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              Product Categories *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {categories.map((category) => (
                <label key={category} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.categories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                    className="sr-only"
                  />
                  <div className={`flex-1 px-4 py-3 text-sm text-center rounded-lg border transition-all ${
                    formData.categories.includes(category)
                      ? 'bg-accent text-white border-accent'
                      : 'bg-warm-50 text-text-primary border-warm-300 hover:border-warm-400'
                  }`}>
                    {category}
                  </div>
                </label>
              ))}
            </div>
          </div>
          
          {/* Business Description */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Business Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows="4"
              className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              placeholder="Tell us about your business, your story, and what makes your products special..."
            />
          </div>
          
          {/* Experience */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Years in Business
            </label>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
            >
              <option value="">Select...</option>
              <option value="less-than-1">Less than 1 year</option>
              <option value="1-3">1-3 years</option>
              <option value="3-5">3-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="more-than-10">More than 10 years</option>
            </select>
          </div>
          
          {/* Product Samples */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Product Information
            </label>
            <textarea
              name="productSamples"
              value={formData.productSamples}
              onChange={handleInputChange}
              rows="3"
              className="w-full px-4 py-3 border border-warm-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              placeholder="Describe your main products, price ranges, and production capacity..."
            />
          </div>
          
          <div className="pt-6">
            <Button type="submit" variant="accent" size="lg" className="w-full">
              Submit Application
            </Button>
          </div>
        </form>
      </div>
    </Card>
  );
};

export default SupplierOnboardingForm;