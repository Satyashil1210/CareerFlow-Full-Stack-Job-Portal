import React from 'react';
import { Button } from './ui/button';
import { Bookmark } from 'lucide-react';
import { Avatar, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { useNavigate } from 'react-router-dom';

const Job = ({ job }) => {
  const navigate = useNavigate();

  // fallback logo (ApnaSite)
  const FALLBACK_LOGO =
    'https://res.cloudinary.com/decz1cyin/image/upload/v1764248882/ApnaSite_rir6ay.png';

  const daysAgoFunction = (mongodbTime) => {
    if (!mongodbTime) return 'Recently';
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    return days === 0 ? 'Today' : `${days} days ago`;
  };

  return (
    <div className="p-5 rounded-md shadow-xl bg-white border border-gray-100 hover:shadow-2xl transition-shadow duration-200">
      {/* Top row: time + bookmark */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {daysAgoFunction(job?.createdAt)}
        </p>
        <Button variant="outline" className="rounded-full" size="icon">
          <Bookmark className="w-4 h-4" />
        </Button>
      </div>

      {/* Company + logo */}
      <div className="flex items-center gap-3 my-3">
        <Button className="p-0 rounded-full" variant="outline" size="icon">
          <Avatar className="w-10 h-10">
            <AvatarImage
              src={job?.company?.logo || FALLBACK_LOGO}
              alt={job?.company?.name || 'Company Logo'}
            />
          </Avatar>
        </Button>
        <div>
          <h1 className="font-semibold text-base">
            {job?.company?.name || 'ApnaSite'}
          </h1>
          <p className="text-sm text-gray-500">
            {job?.location || 'India'}
          </p>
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

      {/* Buttons */}
      <div className="flex items-center gap-4 mt-4">
        <Button
          onClick={() => navigate(`/description/${job?._id}`)}
          variant="outline"
        >
          Details
        </Button>
        <Button className="bg-[#7209b7] hover:bg-[#5f32ad]">
          Save For Later
        </Button>
      </div>
    </div>
  );
};

export default Job;
