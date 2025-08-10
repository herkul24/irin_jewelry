
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('johndoe123', 10);
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Doe',
      name: 'John Doe',
      isAdmin: true,
    },
  });

  console.log('Admin user created:', adminUser.email);

  // Create sample workshops
  const workshop1 = await prisma.workshop.upsert({
    where: { id: 'workshop-1' },
    update: {},
    create: {
      id: 'workshop-1',
      title: 'Schmuckdesign Grundlagen',
      description: 'Lernen Sie die Grundlagen des Schmuckdesigns kennen. In diesem Workshop werden Sie Ihre ersten eigenen Schmuckstücke entwerfen und herstellen. Wir verwenden hochwertige Materialien wie Silber und echte Perlen.',
      price: 120.0,
      duration: 180, // 3 hours
      maxParticipants: 8,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop',
    },
  });

  const workshop2 = await prisma.workshop.upsert({
    where: { id: 'workshop-2' },
    update: {},
    create: {
      id: 'workshop-2',
      title: 'Perlen-Armband Workshop',
      description: 'Erstellen Sie Ihr individuelles Perlen-Armband mit echten Süßwasserperlen. Wir zeigen Ihnen verschiedene Techniken zum Auffädeln und Verschließen. Perfekt für Einsteiger!',
      price: 85.0,
      duration: 120, // 2 hours
      maxParticipants: 10,
      image: 'https://i.ytimg.com/vi/fae4AjHwUOo/hqdefault.jpg',
    },
  });

  const workshop3 = await prisma.workshop.upsert({
    where: { id: 'workshop-3' },
    update: {},
    create: {
      id: 'workshop-3',
      title: 'Ring Anfertigung Workshop',
      description: 'Lernen Sie, wie Sie Ihren eigenen Ring aus Sterling Silber anfertigen. Von der Planung bis zur Fertigstellung - unter professioneller Anleitung entstehen einzigartige Schmuckstücke.',
      price: 150.0,
      duration: 240, // 4 hours
      maxParticipants: 6,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop',
    },
  });

  console.log('Workshops created');

  // Create workshop sessions for the next few weeks
  const now = new Date();
  const sessions = [];

  // Generate sessions for each workshop over the next 4 weeks
  for (let week = 0; week < 4; week++) {
    for (let day = 1; day <= 5; day++) { // Monday to Friday
      const sessionDate = new Date(now);
      sessionDate.setDate(now.getDate() + (week * 7) + day);
      sessionDate.setHours(14, 0, 0, 0); // 2 PM start time

      // Workshop 1 sessions (Tuesdays and Thursdays)
      if (day === 2 || day === 4) {
        const endTime = new Date(sessionDate);
        endTime.setMinutes(endTime.getMinutes() + 180);
        
        sessions.push({
          workshopId: 'workshop-1',
          startTime: sessionDate,
          endTime: endTime,
          availableSpots: 8,
        });
      }

      // Workshop 2 sessions (Mondays and Wednesdays)
      if (day === 1 || day === 3) {
        const endTime = new Date(sessionDate);
        endTime.setMinutes(endTime.getMinutes() + 120);
        
        sessions.push({
          workshopId: 'workshop-2',
          startTime: sessionDate,
          endTime: endTime,
          availableSpots: 10,
        });
      }

      // Workshop 3 sessions (Fridays)
      if (day === 5) {
        const endTime = new Date(sessionDate);
        endTime.setMinutes(endTime.getMinutes() + 240);
        
        sessions.push({
          workshopId: 'workshop-3',
          startTime: sessionDate,
          endTime: endTime,
          availableSpots: 6,
        });
      }
    }
  }

  // Create all workshop sessions
  for (const session of sessions) {
    await prisma.workshopSession.create({ data: session });
  }

  console.log(`Created ${sessions.length} workshop sessions`);

  // Create some sample newsletter subscribers
  const newsletterEmails = [
    'maria@example.com',
    'peter@example.com',
    'sarah@example.com',
    'thomas@example.com',
    'anna@example.com',
  ];

  for (const email of newsletterEmails) {
    await prisma.newsletter.upsert({
      where: { email },
      update: {},
      create: {
        email,
        firstName: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
      },
    });
  }

  console.log('Newsletter subscribers created');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
