import PeopleList from './components/PeopleList';

export default function App() {
  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 16 }}>
      <h2>People Directory</h2>
      <PeopleList />
    </div>
  );
}