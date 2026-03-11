import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Target, Eye, Compass, Lightbulb } from 'lucide-react';

export const VisionMission = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] bg-gradient-to-r from-primary to-accent">
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Vision & Mission
            </h1>
            <p className="text-xl text-white/90">
              Our guiding principles for educational excellence
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="border-t-4 border-t-primary hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-3xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent className="text-lg text-muted-foreground space-y-4">
                <p>
                  To be a leading educational institution that nurtures confident, creative, and compassionate global citizens who excel academically while remaining rooted in strong values and ethics.
                </p>
                <p>
                  We envision a learning environment where every student discovers their unique potential, develops critical thinking skills, and emerges as a well-rounded individual ready to make meaningful contributions to society.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-accent hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-3xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="text-lg text-muted-foreground space-y-4">
                <p>
                  To provide world-class education that combines academic excellence with character development, fostering a love for lifelong learning and preparing students for the challenges of the 21st century.
                </p>
                <p>
                  We are committed to creating a safe, inclusive, and stimulating environment where students can explore, innovate, and grow under the guidance of dedicated educators.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Core Objectives</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Strategic goals that drive our educational approach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Compass className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Academic Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Deliver high-quality education aligned with CBSE curriculum while encouraging critical thinking and innovation.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Holistic Development</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Foster physical, emotional, social, and intellectual growth through diverse co-curricular activities.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Character Building</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Instill strong values, ethics, and life skills that shape responsible and empathetic individuals.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Future Readiness</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Equip students with 21st-century skills including digital literacy, collaboration, and adaptability.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Educational Philosophy */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Our Educational Philosophy</h2>
            <Card className="p-8">
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  At Green Valley International School, we believe that education goes beyond textbooks and examinations. It is about igniting curiosity, fostering creativity, and building confidence in every child.
                </p>
                <p>
                  Our educational philosophy is built on the principle that every student is unique with distinct strengths, interests, and learning styles. We create personalized learning experiences that cater to individual needs while promoting collaborative learning.
                </p>
                <p>
                  We emphasize experiential learning, where students learn by doing, exploring, and discovering. Our curriculum integrates traditional wisdom with modern pedagogy, preparing students not just for examinations but for life itself.
                </p>
                <p>
                  Through continuous assessment, mentorship, and guidance, we ensure that each student reaches their full potential while developing essential life skills such as critical thinking, problem-solving, communication, and leadership.
                </p>
                <p className="font-semibold text-foreground">
                  Together, we are building the leaders, innovators, and changemakers of tomorrow.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
