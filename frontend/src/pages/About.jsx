import React from 'react';
import { Link } from 'react-router-dom';
import { schoolInfo } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Target, Eye, BookOpen, Users, Heart, Trophy } from 'lucide-react';

export const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-primary to-accent overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/35753295/pexels-photo-35753295.jpeg"
            alt="School"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              About Our School
            </h1>
            <p className="text-xl text-white/90">
              Building foundations for lifelong learning and success
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Welcome to {schoolInfo.name}</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Delhi World Public Schools are a renowned chain of schools under the aegis of the Delhi World Foundation - a Dipsites Pedagogy System initiated by Delhi Public School Alumni which includes luminaries like Salman Khurshid (Former External Affairs Minister, Government of India), Chintamani Rao (Former Vice Chairman, Times Broadcasting Company), and several other distinguished personalities.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                We are a {schoolInfo.board}, committed to nurturing young minds and preparing them for the challenges of tomorrow through experiential and progressive child-centered pedagogy.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Our 4-acre green campus features world-class infrastructure including a professional swimming pool, STEM AI & Robotics Lab, Sports Academy, air-conditioned smart classrooms, and comprehensive facilities for holistic development.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                DWPS Kolkata aims to help children develop into confident individuals who are responsible, can make decisions, and interact well with others. We believe every child is unique and deserves personalized attention to unlock their full potential.
              </p>
              <Link to="/admissions">
                <Button size="lg">Apply for Admission - 100% Scholarship Available</Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1770198451881-fe5a4ed592a8"
                alt="School Building"
                className="rounded-lg shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-xl">
                <div className="text-4xl font-bold">4 Acre</div>
                <div className="text-sm">Green Campus</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Values that guide our approach to education and character development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
                <CardTitle>Excellence in Education</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We strive for academic excellence through innovative teaching methods and continuous improvement.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Heart className="h-7 w-7 text-primary" />
                </div>
                <CardTitle>Compassion & Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Creating a nurturing environment where every student feels valued, safe, and supported.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <CardTitle>Integrity & Respect</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Building character through honesty, respect for diversity, and ethical behavior.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Trophy className="h-7 w-7 text-primary" />
                </div>
                <CardTitle>Holistic Development</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Fostering growth in academics, sports, arts, and life skills for well-rounded individuals.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <CardTitle>Innovation & Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Embracing modern pedagogy and technology to prepare students for the future.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <CardTitle>Transparency</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Maintaining open communication with parents and stakeholders for collaborative growth.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Affiliation & Recognition */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">Affiliation & Recognition</h2>
            <Card className="p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Trophy className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-xl">{schoolInfo.affiliation}</div>
                    <div className="text-muted-foreground">{schoolInfo.board}</div>
                  </div>
                </div>
                <p className="text-muted-foreground mt-6">
                  We are proud to be affiliated with the Central Board of Secondary Education (CBSE), 
                  ensuring that our students receive education that meets national standards while 
                  preparing them for competitive examinations and higher education.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-green-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Experience Excellence in Education</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Visit our campus to see our world-class facilities and meet our dedicated faculty
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/contact">
              <Button size="lg" className="text-lg px-8">Schedule Campus Tour</Button>
            </Link>
            <Link to="/admissions">
              <Button size="lg" variant="outline" className="text-lg px-8">Admission Process</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
