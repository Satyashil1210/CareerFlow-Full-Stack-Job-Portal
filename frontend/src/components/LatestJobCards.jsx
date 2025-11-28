import React from 'react';
import { Badge } from './ui/badge';
import { useNavigate } from 'react-router-dom';
import { Avatar, AvatarImage } from './ui/avatar';

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();
  const FALLBACK_LOGO =
    'https://res.cloudinary.com/decz1cyin/image/upload/v1764248882/ApnaSite_rir6ay.png';

  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="p-5 rounded-md shadow-xl bg-white border border-gray-100 cursor-pointer hover:shadow-2xl transition-shadow duration-200"
    >
      {/* Company + logo */}
      <div className="flex items-center gap-3 mb-3">
        <Avatar className="w-10 h-10">
          <AvatarImage
            src={job?.company?.logo || FALLBACK_LOGO}
            alt={job?.company?.name || 'Company Logo'}
          />
        </Avatar>
        <div>
          <h1 className="font-semibold text-base">
            {job?.company?.name || 'ApnaSite'}
          </h1>
          <p className="text-sm text-gray-500">{job?.location || 'India'}</p>
        </div>
      </div>

      {/* Title + description */}
      <div>
        <h1 className="font-bold text-lg my-1">{job?.title}</h1>
        <p className="text-sm text-gray-600 line-clamp-3">
          {job?.description}
        </p>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <Badge className="text-blue-700 font-bold" variant="ghost">
          {job?.position} Positions
        </Badge>
        <Badge className="text-[#F83002] font-bold" variant="ghost">
          {job?.jobType}
        </Badge>
        <Badge className="text-[#7209b7] font-bold" variant="ghost">
          {job?.salary} LPA
        </Badge>
      </div>
    </div>
  );
};

export default LatestJobCards;
