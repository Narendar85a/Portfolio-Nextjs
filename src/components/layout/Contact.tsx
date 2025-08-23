"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import grainImage from "@/assets/images/grain.jpg";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";

export default function Contact({ email, phone }: { email?: string; phone?: string }) {
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <div className="py-16 pt-12 lg:py-24 lg:pt-20">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-emerald-200 to-sky-700 dark:from-emerald-800 dark:to-sky-900 text-gray-900 dark:text-white py-8 px-6 sm:px-10 rounded-3xl text-center md:text-left relative overflow-hidden shadow-lg">
          <div
            className="absolute inset-0 opacity-10 -z-10 bg-cover"
            style={{ backgroundImage: `url(${grainImage.src})` }}
          ></div>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
            {/* Left side: text + cards */}
            <div className="flex-1 space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                {`Let’s create something amazing together`}
              </h2>
              <p className="text-sm sm:text-base">
                {`Ready to bring your next project to life? Let's connect and discuss how I can help you.`}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <Card className="text-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-lg">
                  <CardHeader>
                    <div className="text-3xl">📧</div>
                    <CardTitle className="text-base">Email</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-300 break-words">{email}</p>
                  </CardContent>
                </Card>

                <Card className="text-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-lg">
                  <CardHeader>
                    <div className="text-3xl">📞</div>
                    <CardTitle className="text-base">Phone</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-300 break-words">{phone}</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right side: Contact button */}
            <div className="flex justify-center lg:justify-start">
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button className="cursor-pointer text-white bg-gray-900 dark:bg-white dark:text-gray-900 inline-flex items-center px-6 h-12 rounded-xl gap-2 w-full sm:w-auto border border-gray-900 dark:border-white hover:scale-105 transition-transform">
                    <span className="font-semibold">Contact Me</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </DialogTrigger>

                {/* Scrollable dialog */}
                <DialogContent
                  className={`sm:max-w-[425px] w-full p-6 rounded-xl shadow-lg max-h-[90vh] overflow-y-auto ${
                    theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"
                  }`}
                >
                  <DialogHeader>
                    <DialogTitle className="text-xl font-semibold mb-4">
                      Send a Message
                    </DialogTitle>
                  </DialogHeader>

                  <form
                    action="https://formsubmit.co/narendar8510@gmail.com"
                    method="POST"
                    className="space-y-3"
                  >
                    <input type="hidden" name="_captcha" value="false" />

                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        required
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        required
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Message"
                        rows={6}
                        required
                        className="w-100%"
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="outline"
                      className="w-full hover:scale-105 transition-transform"
                    >
                      Send Message
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
