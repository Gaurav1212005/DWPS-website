import React from 'react';
import { facilities } from '../mock';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export const Facilities = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-primary to-accent overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/3646172/pexels-photo-3646172.jpeg"
            alt="Facilities"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              World-Class Facilities
            </h1>
            <p className="text-xl text-white/90">
              Infrastructure designed to inspire learning and growth
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">State-of-the-Art Infrastructure</h2>
            <p className="text-lg text-muted-foreground">
              Our campus is equipped with modern facilities that provide students with an optimal 
              learning environment. From smart classrooms to specialized laboratories, sports complexes 
              to creative activity centers – we have everything needed for holistic development.
            </p>
          </div>

          {/* Facilities Grid */}
          <div className="space-y-12">
            {facilities.map((facility, index) => (
              <Card key={facility.id} className={`overflow-hidden hover:shadow-xl transition-shadow ${index % 2 === 0 ? '' : 'lg:ml-auto'} max-w-6xl`}>
                <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? 'md:direction-reverse' : ''}`}>
                  <div className={`${index % 2 === 1 ? 'md:order-2' : ''} relative h-[300px] md:h-auto`}>
                    <img
                      src={facility.image}
                      alt={facility.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={`p-8 md:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-4 w-fit">
                      FACILITY {facility.id}
                    </div>
                    <h3 className="text-3xl font-bold mb-4">{facility.name}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Facilities */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Additional Amenities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Air-Conditioned Classrooms</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    All classrooms are air-conditioned with comfortable seating and optimal lighting for a conducive learning environment.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Medical Room</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Fully equipped medical room with trained staff for immediate medical attention and first aid.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Cafeteria</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Hygienic cafeteria serving nutritious and delicious meals prepared with quality ingredients.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Transport Facility</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Safe and reliable school bus service covering major areas of the city with GPS tracking.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>CCTV Surveillance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    24/7 CCTV monitoring throughout the campus ensuring safety and security of all students.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Playground & Green Spaces</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Expansive playgrounds and landscaped green areas for outdoor activities and recreation.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Security */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">Safety & Security</h2>
            <Card className="p-8">
              <p className="text-lg text-muted-foreground mb-6">
                The safety and security of our students is our top priority. Our campus is equipped with 
                comprehensive security measures including:
              </p>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">Trained security personnel at all entry points</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">Visitor management system</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">Fire safety equipment and regular drills</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">Emergency response protocols</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">Parent communication system</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">Child safety training programs</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
