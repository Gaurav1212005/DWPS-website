import React from 'react';
import { activities } from '../mock';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

export const Activities = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-primary to-accent overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1676444920926-c8a084ec4003"
            alt="Activities"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Activities & Clubs
            </h1>
            <p className="text-xl text-white/90">
              Beyond academics - nurturing talents and passions
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Holistic Development Through Activities</h2>
            <p className="text-lg text-muted-foreground">
              We believe that true education extends beyond textbooks. Our comprehensive co-curricular 
              program offers students opportunities to explore their interests, develop new skills, 
              and discover hidden talents in sports, arts, music, and various clubs.
            </p>
          </div>

          {/* Activities Accordion */}
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {activities.map((category) => (
                <AccordionItem key={category.id} value={`item-${category.id}`} className="border rounded-lg px-6 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <AccordionTrigger className="text-xl font-bold hover:text-primary">
                    {category.category}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="grid md:grid-cols-2 gap-4 pt-4">
                      {category.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 rounded-md bg-secondary/30 hover:bg-secondary/50 transition-colors">
                          <div className="h-2 w-2 bg-primary rounded-full flex-shrink-0"></div>
                          <span className="text-muted-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Sports Highlights */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Sports Excellence</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <img
                    src="https://images.unsplash.com/photo-1676444920926-c8a084ec4003"
                    alt="Sports"
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">Outdoor Sports</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Our extensive sports complex includes dedicated fields and courts for various outdoor sports.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Professional coaching in Cricket, Football, and Basketball</li>
                    <li>• Inter-school and inter-house competitions</li>
                    <li>• Annual sports day celebration</li>
                    <li>• Fitness and conditioning programs</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <img
                    src="https://images.unsplash.com/photo-1763561950978-2675d755f80a"
                    alt="Indoor Sports"
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">Indoor Sports & Games</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Climate-controlled indoor sports facilities for year-round training and competitions.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Table Tennis, Badminton, and Chess facilities</li>
                    <li>• Yoga and meditation sessions</li>
                    <li>• Indoor games room with carrom and board games</li>
                    <li>• Regular tournaments and championships</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Activities */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Arts & Culture</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">Performing Arts</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Dance, music, drama, and theatre programs led by experienced instructors to nurture artistic expression.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">Visual Arts</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Drawing, painting, sculpture, and craft workshops to develop creativity and artistic skills.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">Literary Activities</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Debate, elocution, creative writing, and quiz competitions to enhance communication skills.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Clubs & Special Programs */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Special Clubs & Programs</h2>
            <p className="text-center text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
              Our diverse range of clubs provides students with opportunities to pursue their interests 
              and develop specialized skills in a collaborative environment.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle>Science & Innovation Club</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                  Hands-on experiments, project development, and participation in science exhibitions and olympiads.
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle>Robotics & Coding Club</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                  Learn programming, build robots, and participate in national-level coding competitions.
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle>Eco & Environment Club</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                  Environmental awareness programs, tree plantation drives, and sustainability initiatives.
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle>Mathematics Club</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                  Problem-solving sessions, math puzzles, and preparation for mathematics olympiads.
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle>Literary & Debate Society</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                  Develop public speaking, debating, and creative writing skills through regular activities.
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle>Community Service Club</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                  Social outreach programs, charity drives, and initiatives to give back to society.
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Annual Events */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">Annual Celebrations & Events</h2>
            <Card className="p-8">
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-lg mb-2">Annual Sports Day</h3>
                    <p className="text-muted-foreground text-sm">Grand celebration of athletic achievements with inter-house competitions</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Cultural Fest</h3>
                    <p className="text-muted-foreground text-sm">Showcase of talents in dance, music, drama, and art</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Science Exhibition</h3>
                    <p className="text-muted-foreground text-sm">Display of innovative projects and scientific models</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-lg mb-2">Literary Week</h3>
                    <p className="text-muted-foreground text-sm">Debates, elocution, quiz competitions, and book fairs</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Annual Day</h3>
                    <p className="text-muted-foreground text-sm">Grand celebration featuring performances, awards, and achievements</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Inter-School Competitions</h3>
                    <p className="text-muted-foreground text-sm">Participate in various inter-school events throughout the year</p>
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
