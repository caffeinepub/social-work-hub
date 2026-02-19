import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Award, Target, Shield, Lightbulb } from 'lucide-react';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Clinical Director',
      initials: 'SJ',
      bio: 'Licensed clinical social worker with over 15 years of experience in community mental health and family services.',
    },
    {
      name: 'Michael Chen',
      role: 'Community Outreach Coordinator',
      initials: 'MC',
      bio: 'Dedicated to building partnerships and connecting individuals with vital community resources and support networks.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Youth Services Specialist',
      initials: 'ER',
      bio: 'Passionate about empowering young people through mentorship, advocacy, and evidence-based intervention programs.',
    },
    {
      name: 'James Williams',
      role: 'Family Support Counselor',
      initials: 'JW',
      bio: 'Experienced in providing trauma-informed care and supporting families through challenging life transitions.',
    },
  ];

  const coreValues = [
    {
      icon: Award,
      title: 'Excellence',
      description:
        'We maintain the highest professional standards and continuously improve our practices through ongoing education and training.',
    },
    {
      icon: Target,
      title: 'Integrity',
      description:
        'We operate with honesty, transparency, and ethical principles in all our interactions and decision-making processes.',
    },
    {
      icon: Shield,
      title: 'Respect',
      description:
        'We honor the dignity, diversity, and autonomy of every individual we serve, creating a safe and inclusive environment.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description:
        'We embrace creative solutions and evidence-based approaches to address evolving community needs and challenges.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary/5 via-accent/5 to-background py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4" variant="secondary">
              About Us
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Our Story & Mission
            </h1>
            <p className="text-lg text-muted-foreground">
              Learn about our journey, values, and the dedicated team working to make a difference in our community.
            </p>
          </div>
        </div>
      </section>

      {/* Organization History */}
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground">Our History</h2>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              Founded in 2010, Social Work Hub emerged from a grassroots initiative to address the growing need for
              accessible, community-centered social services. What began as a small volunteer effort has grown into a
              comprehensive organization serving thousands of individuals and families each year.
            </p>
            <p>
              Over the past decade, we've expanded our services to meet the evolving needs of our community. From crisis
              intervention and counseling to youth programs and family support, we've remained committed to our founding
              principle: that everyone deserves access to compassionate, professional social work services regardless of
              their circumstances.
            </p>
            <p>
              Today, we're proud to be a trusted resource in our community, working collaboratively with local
              organizations, healthcare providers, schools, and government agencies to create a comprehensive support
              network. Our evidence-based approach, combined with cultural sensitivity and deep community roots, enables
              us to provide effective, meaningful support to those who need it most.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Our Core Values
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {coreValues.map((value) => (
              <Card key={value.title} className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Meet Our Team
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {teamMembers.map((member) => (
              <Card key={member.name} className="border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src="" alt={member.name} />
                      <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-xl">{member.name}</CardTitle>
                      <CardDescription className="text-base">{member.role}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
