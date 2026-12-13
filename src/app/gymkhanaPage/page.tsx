import Image from 'next/image';
import Tabs from '~/components/tabs';

// Gymkhana office bearers, session 2026-27
// (Dean SW notification No. F.NITA/25/(9-DSA)/GYM-ELECT/2014-15/4316-23).
// Photos are empty until they are added: put the file in
// public/executives/ and set `photo` to '/executives/<file name>'.
const executives = [
  {
    name: 'Siddarth Srivastava',
    post: 'Vice President (Boys)',
    photo: '/executives/siddarth-srivastava.jpg',
  },
  {
    name: 'Subarna Roy',
    post: 'Vice President (Girls)',
    photo: '/executives/subarna-roy.jpg',
  },
  {
    name: 'Shanit Tiwari',
    post: 'General Secretary Technical',
    photo: '/executives/shanit-tiwari.jpg',
  },
  {
    name: 'Ashutosh Chaubey',
    post: 'General Secretary Alumni',
    photo: '',
  },
  {
    name: 'Arghyadeep Deb',
    post: 'General Secretary Cultural',
    photo: '/executives/arghyadeep-deb.jpg',
  },
  {
    name: 'Raj Singh Rana',
    post: 'General Secretary Sports',
    photo: '/executives/raj-singh-rana.jpg',
  },
  {
    name: 'Om Mishra',
    post: 'Asst. General Secretary Technical',
    photo: '',
  },
  {
    name: 'Satakshi Gupta',
    post: 'Asst. General Secretary Technical',
    photo: '',
  },
  {
    name: 'Amrita Mukherjee',
    post: 'Asst. General Secretary Alumni',
    photo: '/executives/amrita-mukherjee.jpg',
  },
  {
    name: 'Bhaagyesh Atul Mali',
    post: 'Asst. General Secretary Alumni',
    photo: '/executives/bhaagyesh-atul-mali.jpg',
  },
  {
    name: 'Raima Chaudhury',
    post: 'Asst. General Secretary Cultural',
    photo: '/executives/raima-chaudhury.jpg',
  },
  {
    name: 'Dweep Sutradhar',
    post: 'Asst. General Secretary Cultural',
    photo: '/executives/dweep-sutradhar.jpg',
  },
  {
    name: 'Manish Kumar',
    post: 'Asst. General Secretary Sports',
    photo: '/executives/manish-kumar.jpg',
  },
  {
    name: 'Ravi Raj',
    post: 'Asst. General Secretary Sports',
    photo: '/executives/ravi-raj.jpg',
  },
];

// Shown instead of a photo while `photo` is empty, e.g. "Om Mishra" -> "OM".
function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function AboutGymkhana() {
  return (
    <div className='flex min-h-screen flex-col bg-gray-50 text-gray-900'>
      {/* First Row: Gymkhana Info + Gymkhana Bodies */}
      <div className='container mx-auto flex w-full flex-col gap-6 p-6 md:flex-row'>
        {/* Left Content */}
        <main className='flex-grow md:w-3/4'>
          {/* Welcome Section */}
          <section className='mb-7'>
            <h2 className='mb-4 text-3xl font-bold text-primary'>
              Welcome to Gymkhana, NIT Agartala
            </h2>
            <p className='leading-relaxed text-gray-700'>
              The Gymkhana at NIT Agartala is the student-run governing body
              dedicated to fostering an environment of innovation, creativity,
              and leadership. It serves as the core organization that oversees
              and manages technical, cultural, sports, and student welfare
              activities on campus.
            </p>
          </section>

          {/* Mission Section */}
          <section className='mb-10'>
            <h2 className='mb-1 text-2xl font-bold text-primary'>
              Our Mission
            </h2>
            <p className='leading-relaxed text-gray-700'>
              We aim to empower students by providing opportunities to learn,
              lead, and excel beyond academics. Through various clubs, fests,
              and events, Gymkhana nurtures team spirit, creativity, and
              technical excellence, shaping well-rounded individuals ready for
              the future.
            </p>
          </section>
        </main>

        {/* Right Column: Gymkhana Bodies */}
        <aside className='w-full self-start border-l-2 border-primary bg-white p-6 shadow-md md:w-1/4'>
          <h2 className='mb-4 text-3xl font-bold text-primary'>
            Gymkhana Body
          </h2>
          <Tabs />
        </aside>
      </div>

      {/* Second Row: Executives Section */}
      <div className='w-full bg-white py-10 shadow-md'>
        <section className='container mx-auto px-6'>
          <h2 className='mb-6 text-center text-4xl font-bold text-primary shadow-md'>
            Executives
          </h2>
          <div className='grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8'>
            {executives.map((exec, index) => (
              <div
                key={index}
                className='flex h-full flex-col items-center rounded-lg bg-white p-6 text-center shadow-lg transition-transform hover:scale-105'
              >
                {exec.photo ? (
                  <Image
                    src={exec.photo}
                    alt={exec.name}
                    width={80}
                    height={80}
                    className='rounded-full shadow-md'
                  />
                ) : (
                  <div
                    aria-hidden='true'
                    className='flex h-20 w-20 items-center justify-center rounded-full bg-gray-200 text-xl font-semibold text-gray-500 shadow-md'
                  >
                    {initials(exec.name)}
                  </div>
                )}
                <p className='mt-3 text-lg font-semibold'>{exec.name}</p>
                <p className='text-sm text-gray-600'>{exec.post}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
    );
}
