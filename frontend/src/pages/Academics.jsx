import React from 'react';
import { Link } from 'react-router-dom';
import { academics } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export const Academics = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-primary to-accent overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1588072432836-e10032774350"
            alt="Academics"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Academic Excellence
            </h1>
            <p className="text-xl text-white/90">
              Comprehensive CBSE curriculum designed for holistic development
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Our Academic Approach</h2>
            <p className="text-lg text-muted-foreground">
              We follow the CBSE curriculum with an emphasis on conceptual understanding, critical thinking, 
              and practical application. Our teaching methodology combines traditional wisdom with modern pedagogy, 
              ensuring students are well-prepared for both board examinations and competitive exams.
            </p>
          </div>

          {/* Academic Levels */}
          <div className="space-y-8">
            {academics.map((level, index) => (
              <Card key={level.id} className={`overflow-hidden ${index % 2 === 0 ? 'lg:ml-0' : 'lg:ml-auto'} max-w-5xl hover:shadow-xl transition-shadow`}>
                <div className="grid md:grid-cols-3 gap-0">
                  <div className="bg-primary text-primary-foreground p-8 flex flex-col justify-center">
                    <div className="text-sm font-semibold opacity-90 mb-2">LEVEL {level.id}</div>
                    <h3 className="text-3xl font-bold mb-2">{level.level}</h3>
                    <p className="text-lg opacity-90">{level.classes}</p>
                  </div>
                  <div className="md:col-span-2 p-8">
                    <p className="text-muted-foreground mb-6">{level.description}</p>
                    <div className="space-y-2">
                      <div className="font-semibold mb-3">Key Features:</div>
                      {level.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Teaching Methodology</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Conceptual Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Focus on deep understanding of concepts rather than rote memorization, using real-world examples and practical applications.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Interactive Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Smart classrooms with audio-visual aids, group discussions, and hands-on activities to make learning engaging and effective.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Continuous Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Regular tests, assignments, and projects to track progress, identify areas of improvement, and provide timely feedback.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Laboratory Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Well-equipped science and computer labs for practical experiments, fostering scientific temperament and technical skills.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Project-Based Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Students work on real-world projects that develop research, collaboration, and problem-solving skills.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Personalized Attention</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Small class sizes and doubt-clearing sessions ensure every student receives individual support and guidance.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Special Programs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Special Academic Programs</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-t-4 border-t-primary">
                <CardHeader>
                  <CardTitle className="text-2xl">Competitive Exam Preparation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Additional coaching for IIT-JEE, NEET, Olympiads, and other competitive examinations.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>Specialized faculty and study material</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>Regular mock tests and analysis</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>Doubt clearing sessions</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-accent">
                <CardHeader>
                  <CardTitle className="text-2xl">Remedial Classes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Extra support for students who need additional help in specific subjects or topics.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>One-on-one mentoring</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>Customized learning plans</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>Progress tracking</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-primary">
                <CardHeader>
                  <CardTitle className="text-2xl">Career Counseling</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Professional guidance to help students make informed decisions about their future careers.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>Aptitude tests and assessments</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>College application support</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>Industry expert interactions</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-accent">
                <CardHeader>
                  <CardTitle className="text-2xl">Digital Learning</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Integration of technology in education with online resources and smart classroom tools.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>E-learning platforms</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>Digital study materials</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>Online assessments</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-green-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Give Your Child the Best Education</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Enroll now for the academic year 2026-27 and be part of our excellence journey
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/admissions">
              <Button size="lg" className="text-lg px-8">Apply for Admission</Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
