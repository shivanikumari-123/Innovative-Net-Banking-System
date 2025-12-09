import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Shield, Key, Smartphone, History, LogOut } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Security() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Security</h1>
        <p className="text-muted-foreground">Manage your account security and authentication methods.</p>
      </div>

      <div className="grid gap-6">
        {/* Password */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Key className="h-5 w-5"/> Password</CardTitle>
                <CardDescription>Ensure your account is secure with a strong password.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="current">Current Password</Label>
                        <Input id="current" type="password" />
                    </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="new">New Password</Label>
                        <Input id="new" type="password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="confirm">Confirm Password</Label>
                        <Input id="confirm" type="password" />
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button className="bg-primary text-primary-foreground">Update Password</Button>
            </CardFooter>
        </Card>

        {/* 2FA */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Smartphone className="h-5 w-5"/> Two-Factor Authentication</CardTitle>
                <CardDescription>Add an extra layer of security to your account.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
                <div className="space-y-0.5">
                    <Label className="text-base">Authenticator App</Label>
                    <p className="text-sm text-muted-foreground">Use an app like Google Authenticator to generate codes.</p>
                </div>
                <Switch />
            </CardContent>
        </Card>

        {/* Login History */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><History className="h-5 w-5"/> Login History</CardTitle>
                <CardDescription>Recent activity on your account.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {[
                        { device: "Chrome on Windows", location: "Mumbai, India", time: "Just now", status: "Active" },
                        { device: "Safari on iPhone", location: "Bangalore, India", time: "2 hours ago", status: "Logged out" },
                        { device: "Firefox on Mac", location: "Delhi, India", time: "Yesterday", status: "Logged out" },
                    ].map((session, i) => (
                        <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                            <div>
                                <p className="font-medium">{session.device}</p>
                                <p className="text-sm text-muted-foreground">{session.location} • {session.time}</p>
                            </div>
                            {session.status === 'Active' ? (
                                <Badge className="bg-emerald-600">Active Now</Badge>
                            ) : (
                                <Button variant="ghost" size="sm" className="text-muted-foreground">Details</Button>
                            )}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
        
        {/* Danger Zone */}
         <Card className="border-destructive/50">
            <CardHeader>
                <CardTitle className="text-destructive flex items-center gap-2"><Shield className="h-5 w-5"/> Danger Zone</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                    Once you delete your account, there is no going back. Please be certain.
                </p>
                <Button variant="destructive">Delete Account</Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
