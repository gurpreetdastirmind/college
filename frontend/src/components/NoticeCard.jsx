import { FaFilePdf } from 'react-icons/fa';

export default function NoticeCard({ notice }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <div className="flex flex-wrap gap-3 items-center mb-2">
        <span className="bg-accent text-white text-xs px-3 py-1 rounded-full font-semibold">
          {notice.date}
        </span>
        {notice.category && (
          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {notice.category}
          </span>
        )}
      </div>
    </div>
  );
}