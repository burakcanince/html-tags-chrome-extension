import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { htmlTags } from './data/htmlTags';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTags = useMemo(() => {
    const searchString = searchTerm.toLowerCase();
    return htmlTags.filter(tag =>
      tag.name.toLowerCase().includes(searchString) ||
      tag.description.toLowerCase().includes(searchString)
    );
  }, [searchTerm]);

  return (
    <div className="bg-[#f7f7f7] p-4">
      <h1 className="mb-2 text-center text-xl font-semibold">
        HTML Tags
      </h1>

      <p className="mb-5 text-center text-[#545454]">
        Search HTML elements by tag name or description
      </p>

      <div className="relative mb-3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
        <input
          type="text"
          placeholder="Search HTML tags"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-white w-full pl-9 pr-3 py-3 border border-[#cdcdcd] rounded-lg outline-none"
        />
      </div>

      <div className="flex flex-col gap-3">
        {filteredTags.length > 0 ? (
          filteredTags.map(tag => (
            <div className="bg-white rounded-lg border border-gray-200 p-4" key={tag.name}>
              <h3 className="mb-1 text-sm font-semibold">
                {`<${tag.name}>`}
              </h3>
              <p className="text-gray-500 text-sm">
                {tag.description}
              </p>
            </div>
          ))
        ) : (
          <p className="mt-5 text-center text-gray-700">
            No HTML tags found
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
