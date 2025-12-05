'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User } from "@/lib/definitions";
import { GraduationCap, Building, User as UserIcon, Phone, Mail, Upload } from 'lucide-react';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { ProgramsDashboard } from './college/programs-dashboard';

export function CollegeDashboard({ user }: { user: User }) {
  const collegeImage = PlaceHolderImages.find(img => img.id === 'college-photo');
  const [previewUrl, setPreviewUrl] = useState<string | null>(collegeImage?.imageUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
        toast({ title: "Image Uploaded", description: "Your new college photo has been selected." });
      };
      reader.readAsDataURL(file);
    } else {
        toast({ variant: "destructive", title: "Invalid File", description: "Please select a valid image file." });
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">College Dashboard</h1>
        <p className="text-muted-foreground">Welcome! Manage your institution's profile and connections.</p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1 space-y-8">
            <Card className="border-black/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="text-primary"/>
                        College Details
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center">
                        <Building className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-semibold mr-2">Name:</span> 
                        <span>{user.collegeName || 'Not Set'}</span>
                    </div>
                    <div className="flex items-center">
                        <UserIcon className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-semibold mr-2">Authorized Person:</span> 
                        <span>{user.authorizedPerson || `${user.name} ${user.surname}`}</span>
                    </div>
                    <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-semibold mr-2">Email:</span> 
                        <span>{user.email}</span>
                    </div>
                    <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-semibold mr-2">Phone:</span> 
                        <span>{user.phone}</span>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
           <Card className="border-black/20">
                <CardHeader>
                    <CardTitle>College Photo</CardTitle>
                    <CardDescription>Upload a picture of your campus.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="w-full aspect-video relative rounded-md overflow-hidden border">
                         {previewUrl ? (
                            <Image
                            src={previewUrl}
                            alt="College photo preview"
                            fill
                            style={{ objectFit: 'cover' }}
                            data-ai-hint={collegeImage?.imageHint}
                            />
                        ) : (
                            <div className="flex items-center justify-center h-full bg-muted">
                                <span className="text-muted-foreground">No image selected</span>
                            </div>
                        )}
                    </div>
                    <Input
                        type="file"
                        id="photo"
                        name="photo"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*"
                    />
                    <Button onClick={handleUploadClick} className="w-full">
                        <Upload className="mr-2" />
                        Upload Photo
                    </Button>
                </CardContent>
           </Card>
        </div>
      </div>

      <ProgramsDashboard />

    </div>
  );
}
