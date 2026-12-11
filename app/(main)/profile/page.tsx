"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  CalendarDays,
  Edit,
  Save,
  X,
  Camera,
  Trash2,
  User,
} from "lucide-react";
import {
  ProfileFormData,
  profileSchema,
} from "@/components/schemas/profileSchema";

const defaultProfile: ProfileFormData = {
  name: "Admin User",
  email: "admin@example.com",
  phone: "+91 9876543210",
  location: "Kolkata, India",
  position: "Frontend Developer",
  bio: "Passionate developer who loves building modern and responsive web applications.",
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [avatar, setAvatar] = useState<string>("");
  const [savedAvatar, setSavedAvatar] = useState<string>("");
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: yupResolver(profileSchema),
    defaultValues: defaultProfile,
  });
  const profile = watch();

  const getInitials = (name: string) => {
    return (
      name
        ?.trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "AU"
    );
  };

  useEffect(() => {
    const savedProfile = localStorage.getItem("adminProfile");
    const savedPhoto = localStorage.getItem("adminProfilePhoto");
    if (savedProfile) {
      try {
        reset({
          ...defaultProfile,
          ...JSON.parse(savedProfile),
        });
      } catch {
        reset(defaultProfile);
      }
    }
    if (savedPhoto) {
      setAvatar(savedPhoto);
      setSavedAvatar(savedPhoto);
    }

    setLoading(false);
  }, [reset]);

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2 MB");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
        toast.success("Photo preview updated");
      }
    };
    reader.onerror = () => {
      toast.error("Unable to read image");
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };
  const handleRemovePhoto = () => {
    setAvatar("");
    toast.info("Photo removed from preview");
  };
  const onSubmit = (data: ProfileFormData) => {
    try {
      localStorage.setItem("adminProfile", JSON.stringify(data));
      if (avatar) {
        localStorage.setItem("adminProfilePhoto", avatar);
      } else {
        localStorage.removeItem("adminProfilePhoto");
      }
      setSavedAvatar(avatar);
      reset(data);
      setIsEditing(false);
      toast.success("Profile updated successfully!");
    } catch {
      toast.error(
        "Unable to save profile. Image may be too large for browser storage.",
      );
    }
  };

  const handleCancel = () => {
    const savedProfile = localStorage.getItem("adminProfile");
    if (savedProfile) {
      try {
        reset({
          ...defaultProfile,
          ...JSON.parse(savedProfile),
        });
      } catch {
        reset(defaultProfile);
      }
    } else {
      reset(defaultProfile);
    }
    setAvatar(savedAvatar);
    setIsEditing(false);
    toast.info("Changes discarded");
  };

  if (loading) {
    return <div className="p-6 text-gray-500">Loading profile...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your personal information and account details.
          </p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} className="cursor-pointer">
            <Edit size={16} />
            Edit Profile
          </Button>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1 ring-0! border-2 border-gray-300 py-0">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div className="relative">
                <Avatar className="h-28 w-28 border-2 border-white shadow-md">
                  <AvatarImage
                    src={avatar || undefined}
                    alt="Admin Profile"
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-blue-100 text-3xl font-bold text-blue-600">
                    {getInitials(profile.name)}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <label
                    htmlFor="profilePhoto"
                    className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-blue-600 text-white shadow hover:bg-blue-700"
                  >
                    <Camera size={17} />
                    <input
                      id="profilePhoto"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handlePhotoUpload}
                    />
                  </label>
                )}
              </div>
              {isEditing && avatar && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-3 text-red-500 hover:text-red-600"
                  onClick={handleRemovePhoto}
                >
                  <Trash2 size={15} className="mr-2" />
                  Remove Photo
                </Button>
              )}
              {isEditing && (
                <p className="mt-2 text-xs text-gray-400">
                  JPG, PNG or WEBP. Maximum 2 MB.
                </p>
              )}
              <h2 className="mt-4 text-xl font-bold">
                {profile.name || "Your Name"}
              </h2>
              <p className="text-sm text-gray-500">
                {profile.position || "Your Position"}
              </p>
              <div className="mt-6 w-full space-y-4 border-t border-gray-300 pt-5 text-left">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail size={18} className="shrink-0 text-blue-600" />
                  <span className="break-all">{profile.email || "Email"}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Phone size={18} className="shrink-0 text-blue-600" />
                  {profile.phone || "Phone"}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <MapPin size={18} className="shrink-0 text-blue-600" />
                  {profile.location || "Location"}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Briefcase size={18} className="shrink-0 text-blue-600" />
                  {profile.position || "Position"}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <CalendarDays size={18} className="shrink-0 text-blue-600" />
                  Joined December 2026
                </div>
                <div className="border-t pt-4 border-gray-300">
                  <p className="mb-2 text-sm font-semibold text-gray-800">
                    About Me
                  </p>
                  <p className="text-sm leading-6 text-gray-500">
                    {profile.bio || "No bio added yet."}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 ring-0! border-2 border-gray-300">
            <CardHeader className="mb-6 text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <User size={20} />
                Personal Information
              </CardTitle>
              <p className="text-sm text-gray-500">
                Update your personal details below.
              </p>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="font-medium">Full Name</label>
                  <Input
                    {...register("name")}
                    disabled={!isEditing}
                    placeholder="Enter your name"
                    className="h-10 mt-1 border border-gray-400"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input
                    {...register("email")}
                    disabled={!isEditing}
                    placeholder="Enter your email"
                    className="h-10 mt-1 border border-gray-400"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input
                    {...register("phone")}
                    disabled={!isEditing}
                    placeholder="Enter phone number"
                    className="h-10 mt-1 border border-gray-400"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location</label>
                  <Input
                    {...register("location")}
                    disabled={!isEditing}
                    placeholder="Enter location"
                    className="h-10 mt-1 border border-gray-400"
                  />
                  {errors.location && (
                    <p className="text-xs text-red-500">
                      {errors.location.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium">Job Position</label>
                  <Input
                    {...register("position")}
                    disabled={!isEditing}
                    placeholder="Enter your position"
                    className="h-10 mt-1 border border-gray-400"
                  />
                  {errors.position && (
                    <p className="text-xs text-red-500">
                      {errors.position.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium">About Me</label>
                  <Textarea
                    {...register("bio")}
                    disabled={!isEditing}
                    placeholder="Write something about yourself..."
                    rows={10}
                    className="mt-1 border border-gray-400"
                  />
                  {errors.bio && (
                    <p className="text-xs text-red-500">{errors.bio.message}</p>
                  )}
                </div>
              </div>
              {isEditing && (
                <div className="flex justify-end gap-3 pt-5">
                  <Button
                    type="button"
                    onClick={handleCancel}
                    className="cursor-pointer bg-red-600 text-white py-4.5 px-5"
                  >
                    <X size={16} />
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    className="cursor-pointer bg-blue-500 text-white py-4.5 px-5"
                  >
                    <Save size={16} />
                    Save Changes
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}
