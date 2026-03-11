import React from 'react';
import { news } from '../mock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Calendar } from 'lucide-react';

export const News = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] bg-gradient-to-r from-primary to-accent">
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              News & Events
            </h1>
            <p className="text-xl text-white/90">
              Stay updated with the latest happenings at our school
            </p>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Latest News & Updates</h2>
          
          <div className="max-w-6xl mx-auto space-y-8">
            {news.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="grid md:grid-cols-3 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-2 p-8">
                    <div className="flex items-center gap-2 text-primary mb-3">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm font-semibold">{item.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Calendar */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Upcoming Events Calendar</h2>
            
            <Card className="p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 border-l-4 border-l-primary bg-white rounded-r-lg">
                  <div className="text-center bg-primary text-primary-foreground p-3 rounded-lg min-w-[70px]">
                    <div className="text-2xl font-bold">15</div>
                    <div className="text-sm">MAR</div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">Annual Sports Day 2026</h3>
                    <p className="text-muted-foreground">Grand celebration with athletic competitions, march past, and awards ceremony</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border-l-4 border-l-accent bg-white rounded-r-lg">
                  <div className="text-center bg-accent text-accent-foreground p-3 rounded-lg min-w-[70px]">
                    <div className="text-2xl font-bold">20</div>
                    <div className="text-sm">FEB</div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">Science Exhibition</h3>
                    <p className="text-muted-foreground">Students showcase innovative projects and scientific models</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border-l-4 border-l-primary bg-white rounded-r-lg">
                  <div className="text-center bg-primary text-primary-foreground p-3 rounded-lg min-w-[70px]">
                    <div className="text-2xl font-bold">05</div>
                    <div className="text-sm">APR</div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">Cultural Fest 2026</h3>
                    <p className="text-muted-foreground">A grand celebration of arts, music, dance, and drama</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border-l-4 border-l-accent bg-white rounded-r-lg">
                  <div className="text-center bg-accent text-accent-foreground p-3 rounded-lg min-w-[70px]">
                    <div className="text-2xl font-bold">28</div>
                    <div className="text-sm">JAN</div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">Inter-School Debate Competition</h3>
                    <p className="text-muted-foreground">Students from various schools compete in this prestigious event</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Recent Achievements</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-5xl mb-4">🏆</div>
                  <CardTitle>Academic Excellence</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    100% pass rate in Class X and XII board examinations with 45 students scoring above 95%
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-5xl mb-4">⚽</div>
                  <CardTitle>Sports Triumph</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Winners of Inter-School Football Championship and State-Level Athletics Meet 2025
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-5xl mb-4">🤖</div>
                  <CardTitle>National Recognition</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    First place at National Robotics Competition and Science Olympiad Gold Medalists
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
