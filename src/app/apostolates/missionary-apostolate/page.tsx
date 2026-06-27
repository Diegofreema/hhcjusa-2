'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';

/**
 * Missionary Apostolate page
 */
export default function MissionaryApostolatePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-linear-to-br from-primary/10 via-secondary/20 to-background">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-sm font-medium text-black mb-3 tracking-wide uppercase">
              Apostolates
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Missionary Apostolate
            </h1>
          </motion.div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/5.jpg"
                  alt="Missionary Apostolate"
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                Missionary Apostolate
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                As members of the Church which is missionary in nature, we
                undertake missionary apostolate by readily and willingly going
                forth to manifest God&apos;s love for His people, even &quot;to
                the ends of the earth&quot;. In our missionary apostolic
                activities, we try to adapt to local conditions and identify
                with the people, after the example of Mother Mary Charles
                Walker, our Foundress.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}
