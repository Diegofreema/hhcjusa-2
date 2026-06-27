import { Container } from '@/components/layout/container';
import { GrantsTable } from '@/features/grants/components/grants-table';
import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Archived Grants Page',
  description:
    'This archived grants page is excluded from search results for the HHCJ USA Province website.',
  path: '/grants',
  noIndex: true,
});

/**
 * Grants database page
 */
export default function GrantsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-secondary/10">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-medium text-black mb-3 tracking-wide uppercase">
              Our Impact
            </p>
            <h1 className="font-serif text-5xl md:text-6xl mb-6">
              Grants Database
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore our grants to organizations making transformative change
              in their communities. Use the filters below to search by program
              area, location, or year.
            </p>
          </div>
        </Container>
      </section>

      {/* Grants Table */}
      <section className="py-20">
        <Container>
          <GrantsTable />
        </Container>
      </section>
    </>
  );
}
