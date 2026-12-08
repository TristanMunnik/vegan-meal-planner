import PageHeader from '../components/layout/PageHeader.jsx';

// Placeholder for sections that exist in the navigation but are not built yet.
export default function ComingSoonPage({ title, description }) {
  return (
    <>
      <PageHeader eyebrow="Coming soon" title={title} description={description} />
      <p className="note">This section is planned for a later update. No data is collected here yet.</p>
    </>
  );
}
