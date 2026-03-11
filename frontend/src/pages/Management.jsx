import React from 'react';
import { Link } from 'react-router-dom';
import { management } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Quote } from 'lucide-react';

export const Management = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] bg-gradient-to-r from-primary to-accent">
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Our Leadership
            </h1>
            <p className="text-xl text-white/90">
              Guided by vision, driven by excellence
            </p>
          </div>
        </div>
      </section>

      {/* Management Messages */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-16">
            {management.map((person, index) => (
              <Card key={person.id} className="overflow-hidden">
                <div className={`grid md:grid-cols-${index % 2 === 0 ? '5' : '5'} gap-0`}>
                  <div className={`md:col-span-2 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                    <div className="h-full">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover min-h-[400px]"
                      />
                    </div>
                  </div>
                  <div className={`md:col-span-3 p-8 md:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <div className="mb-6">
                      <div className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
                        {person.position}
                      </div>
                      <h2 className="text-3xl font-bold">{person.name}</h2>
                    </div>
                    <div className="relative">
                      <Quote className="h-8 w-8 text-primary/20 absolute -top-2 -left-2" />
                      <p className="text-lg text-muted-foreground leading-relaxed pl-6">
                        {person.message}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Be part of an institution that values excellence, integrity, and holistic development
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/admissions">
              <Button size="lg" className="text-lg px-8">Apply Now</Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8">Get in Touch</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
