import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import {
  Users,
  Heart,
  Home,
  GraduationCap,
  Briefcase,
  Shield,
  Phone,
  MessageCircle,
} from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: Users,
      title: 'Individual Counseling',
      description:
        'One-on-one support for mental health, personal challenges, and life transitions. Our licensed counselors provide a safe, confidential space for healing and growth.',
      features: ['Mental health support', 'Trauma-informed care', 'Goal setting & planning', 'Coping strategies'],
      image: '/assets/generated/guidance-icon.dim_128x128.png',
    },
    {
      icon: Heart,
      title: 'Family Support Services',
      description:
        'Comprehensive support for families facing challenges including conflict resolution, parenting support, and strengthening family relationships.',
      features: ['Family therapy', 'Parenting education', 'Conflict mediation', 'Reunification support'],
      image: '/assets/generated/community-icon.dim_128x128.png',
    },
    {
      icon: Home,
      title: 'Housing Assistance',
      description:
        'Help navigating housing resources, preventing homelessness, and securing stable housing for individuals and families in need.',
      features: ['Emergency housing', 'Rental assistance', 'Housing navigation', 'Landlord mediation'],
      image: '/assets/generated/community-icon.dim_128x128.png',
    },
    {
      icon: GraduationCap,
      title: 'Youth & Education Programs',
      description:
        'Mentorship, tutoring, and support services designed to help young people succeed academically and develop life skills.',
      features: ['Academic support', 'Mentorship programs', 'Life skills training', 'College preparation'],
      image: '/assets/generated/guidance-icon.dim_128x128.png',
    },
    {
      icon: Briefcase,
      title: 'Employment Services',
      description:
        'Job readiness training, resume assistance, and connections to employment opportunities to support economic stability.',
      features: ['Job search assistance', 'Resume building', 'Interview preparation', 'Skills training'],
      image: '/assets/generated/guidance-icon.dim_128x128.png',
    },
    {
      icon: Shield,
      title: 'Crisis Intervention',
      description:
        'Immediate support and resources for individuals and families experiencing crisis situations, available 24/7.',
      features: ['24/7 crisis hotline', 'Safety planning', 'Emergency resources', 'Rapid response'],
      image: '/assets/generated/community-icon.dim_128x128.png',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary/5 via-accent/5 to-background py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4" variant="secondary">
              Our Services
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Comprehensive Support for Every Need
            </h1>
            <p className="text-lg text-muted-foreground">
              We offer a wide range of professional social work services designed to support individuals, families, and
              communities through life's challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col border-border/50 transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
                  <img src={service.image} alt="" className="h-12 w-12 opacity-80" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="mb-4 text-base">{service.description}</CardDescription>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">Key Features:</p>
                  <ul className="space-y-1">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start text-sm text-muted-foreground">
                        <span className="mr-2 mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Methods */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              How to Access Our Services
            </h2>
            <p className="mb-12 text-lg text-muted-foreground">
              Getting started is easy. Choose the method that works best for you to connect with our team.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Call Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Speak directly with our intake team to discuss your needs and schedule an appointment.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Contact Form</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 text-base">
                    Fill out our online form and we'll get back to you within 24 hours.
                  </CardDescription>
                  <Button asChild className="w-full">
                    <Link to="/contact">Send a Message</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
