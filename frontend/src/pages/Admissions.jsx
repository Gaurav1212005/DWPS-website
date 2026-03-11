import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { admissionInfo } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { CheckCircle2, FileText, Users, CheckSquare, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export const Admissions = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    dob: '',
    classApplying: '',
    parentName: '',
    phone: '',
    email: '',
    address: '',
    previousSchool: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Store in local storage for demo
    const enquiries = JSON.parse(localStorage.getItem('admissionEnquiries') || '[]');
    enquiries.push({ ...formData, submittedAt: new Date().toISOString() });
    localStorage.setItem('admissionEnquiries', JSON.stringify(enquiries));
    
    toast.success('Enquiry Submitted!', {
      description: 'Thank you! We will contact you within 24 hours.'
    });
    
    // Reset form
    setFormData({
      studentName: '',
      dob: '',
      classApplying: '',
      parentName: '',
      phone: '',
      email: '',
      address: '',
      previousSchool: '',
      message: ''
    });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-primary to-accent overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1524069290683-0457abfe42c3"
            alt="Admissions"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Admissions Open 2026-27
            </h1>
            <p className="text-xl text-white/90 mb-6">
              Join us in shaping a brighter future for your child
            </p>
            <div className="inline-block bg-white text-primary px-6 py-3 rounded-full font-semibold text-lg">
              Limited Seats Available • Apply Now!
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Admission Process</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple and transparent process to ensure a smooth admission experience
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {admissionInfo.process.map((step) => {
              const icons = [FileText, Users, CheckSquare, CheckCircle2];
              const Icon = icons[step.step - 1];
              return (
                <Card key={step.step} className="hover:shadow-lg transition-shadow text-center border-t-4 border-t-primary">
                  <CardHeader>
                    <div className="mx-auto h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-sm font-bold text-primary mb-2">STEP {step.step}</div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Age Criteria */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Age Criteria for Admission</h2>
              <p className="text-xl text-muted-foreground">
                As per CBSE guidelines for academic year 2026-27
              </p>
            </div>

            <Card>
              <CardContent className="p-8">
                <div className="space-y-4">
                  {admissionInfo.ageChart.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b last:border-b-0">
                      <div className="font-semibold">{item.class}</div>
                      <div className="text-muted-foreground flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {item.age}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Required Documents</h2>
              <p className="text-xl text-muted-foreground">
                Please keep the following documents ready for the admission process
              </p>
            </div>

            <Card>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-4">
                  {admissionInfo.documents.map((doc, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{doc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Admission Enquiry Form</h2>
              <p className="text-xl text-muted-foreground">
                Fill the form below and our admission team will get in touch with you
              </p>
            </div>

            <Card>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="studentName">Student's Full Name *</Label>
                      <Input
                        id="studentName"
                        required
                        value={formData.studentName}
                        onChange={(e) => handleChange('studentName', e.target.value)}
                        placeholder="Enter student's name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dob">Date of Birth *</Label>
                      <Input
                        id="dob"
                        type="date"
                        required
                        value={formData.dob}
                        onChange={(e) => handleChange('dob', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="classApplying">Class Applying For *</Label>
                    <Select value={formData.classApplying} onValueChange={(value) => handleChange('classApplying', value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nursery">Nursery</SelectItem>
                        <SelectItem value="lkg">LKG</SelectItem>
                        <SelectItem value="ukg">UKG</SelectItem>
                        <SelectItem value="class1">Class 1</SelectItem>
                        <SelectItem value="class2">Class 2</SelectItem>
                        <SelectItem value="class3">Class 3</SelectItem>
                        <SelectItem value="class4">Class 4</SelectItem>
                        <SelectItem value="class5">Class 5</SelectItem>
                        <SelectItem value="class6">Class 6</SelectItem>
                        <SelectItem value="class7">Class 7</SelectItem>
                        <SelectItem value="class8">Class 8</SelectItem>
                        <SelectItem value="class9">Class 9</SelectItem>
                        <SelectItem value="class10">Class 10</SelectItem>
                        <SelectItem value="class11">Class 11</SelectItem>
                        <SelectItem value="class12">Class 12</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="parentName">Parent/Guardian Name *</Label>
                      <Input
                        id="parentName"
                        required
                        value={formData.parentName}
                        onChange={(e) => handleChange('parentName', e.target.value)}
                        placeholder="Enter parent's name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Contact Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="Enter contact number"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="Enter email address"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      required
                      value={formData.address}
                      onChange={(e) => handleChange('address', e.target.value)}
                      placeholder="Enter complete address"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="previousSchool">Previous School (if any)</Label>
                    <Input
                      id="previousSchool"
                      value={formData.previousSchool}
                      onChange={(e) => handleChange('previousSchool', e.target.value)}
                      placeholder="Enter previous school name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Message</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Any specific queries or requirements"
                      rows={4}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Submit Enquiry
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our admission team is here to help. Schedule a campus visit or call us directly
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/contact">
              <Button size="lg" className="text-lg px-8">Contact Admission Office</Button>
            </Link>
            <a href="tel:+919876543210">
              <Button size="lg" variant="outline" className="text-lg px-8">Call Now</Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
