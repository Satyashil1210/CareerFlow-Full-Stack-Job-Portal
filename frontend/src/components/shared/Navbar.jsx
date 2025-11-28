import React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { LogOut, User2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur">
      <nav className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-[#6A38C2] via-[#F83002] to-orange-400 flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
            J
          </div>
          <div className="leading-tight">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              Job<span className="text-[#F83002]">Portal</span>
            </h1>
            <p className="hidden sm:block text-xs text-gray-500">
              Career flow, made simple.
            </p>
          </div>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-6">
          {/* Nav links */}
          <ul className="hidden md:flex font-medium items-center gap-6 text-sm">
            {user && user.role === "recruiter" ? (
              <>
                <li>
                  <Link
                    to="/admin/companies"
                    className="text-gray-700 hover:text-[#6A38C2] transition-colors"
                  >
                    Companies
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin/jobs"
                    className="text-gray-700 hover:text-[#6A38C2] transition-colors"
                  >
                    Jobs
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/"
                    className="text-gray-700 hover:text-[#6A38C2] transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/jobs"
                    className="text-gray-700 hover:text-[#6A38C2] transition-colors"
                  >
                    Jobs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/browse"
                    className="text-gray-700 hover:text-[#6A38C2] transition-colors"
                  >
                    Browse
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* Auth / User */}
          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button
                  variant="outline"
                  className="border-gray-300 hover:bg-gray-100 text-sm"
                >
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#6A38C2] hover:bg-[#5b30a6] text-sm shadow-sm">
                  Signup
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center gap-2 rounded-full border border-gray-200 px-2 py-1 hover:shadow-sm hover:bg-gray-50 transition">
                  <Avatar className="h-9 w-9">
                    <AvatarImage
                      src={user?.profile?.profilePhoto}
                      alt={user?.fullname || "User avatar"}
                    />
                  </Avatar>
                  <span className="hidden sm:block text-sm font-medium text-gray-700">
                    {user?.fullname?.split(" ")[0]}
                  </span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="space-y-3">
                  {/* Top user info */}
                  <div className="flex gap-3 items-center">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={user?.profile?.profilePhoto}
                        alt={user?.fullname || "User avatar"}
                      />
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-sm">
                        {user?.fullname}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {user?.profile?.bio || "Welcome to JobPortal!"}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="border-t pt-2 mt-1 flex flex-col gap-2 text-gray-600">
                    {user && user.role === "student" && (
                      <div className="flex w-fit items-center gap-2 cursor-pointer">
                        <User2 className="h-4 w-4" />
                        <Button
                          variant="link"
                          className="p-0 h-auto text-sm text-[#6A38C2]"
                        >
                          <Link to="/profile">View Profile</Link>
                        </Button>
                      </div>
                    )}

                    <div className="flex w-fit items-center gap-2 cursor-pointer">
                      <LogOut className="h-4 w-4 text-red-500" />
                      <Button
                        onClick={logoutHandler}
                        variant="link"
                        className="p-0 h-auto text-sm text-red-600"
                      >
                        Logout
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
