import React, { useState } from 'react';
import { gallery } from '../mock';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(gallery.map(item => item.category))];

  const filteredGallery = filter === 'All' 
    ? gallery 
    : gallery.filter(item => item.category === filter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] bg-gradient-to-r from-primary to-accent">
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Photo Gallery
            </h1>
            <p className="text-xl text-white/90">
              Capturing moments of learning, growth, and celebration
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? 'default' : 'outline'}
                onClick={() => setFilter(category)}
                className="transition-all"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <Card key={item.id} className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <div>
                      <div className="text-white font-bold text-lg">{item.title}</div>
                      <div className="text-white/80 text-sm">{item.category}</div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Showing {filteredGallery.length} {filter === 'All' ? 'photos' : `${filter} photos`}
            </p>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">Video Gallery</h2>
            <Card className="p-8">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <div className="text-4xl mb-2">🎬</div>
                  <p className="text-muted-foreground">School Virtual Tour Video</p>
                  <p className="text-sm text-muted-foreground mt-2">Coming Soon...</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                Take a virtual tour of our campus and witness the vibrant learning environment firsthand.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
