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

export default function Contact({ email, phone }: { email: string; phone: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="py-16 pt-12 lg:py-24 lg:pt-20">
      <div className="container">
        <div className="bg-gradient-to-r from-emerald-200 to-sky-700 dark:from-emerald-800 dark:to-sky-900 text-gray-900 dark:text-white py-8 px-10 rounded-3xl text-center md:text-left relative overflow-hidden shadow-lg">
          <div
            className="absolute inset-0 opacity-10 -z-10"
            style={{ backgroundImage: `url(${grainImage.src})`, backgroundSize: "cover" }}
          ></div>

          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center">
            {/* Left side with text and cards */}
            <div className="flex-1 space-y-4">
              <h2 className="font-serif text-2xl md:text-3xl font-bold">
                Let’s create something amazing together
              </h2>
              <p className="text-sm md:text-base">
                Ready to bring your next project to life? Let's connect and discuss how I can help you.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 sm:grid-cols-1 gap-4 pt-4">
                <Card className="text-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-lg">
                  <CardHeader>
                    <div className="text-3xl">📧</div>
                    <CardTitle className="text-base">Email</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{email}</p>
                  </CardContent>
                </Card>

                <Card className="text-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-lg">
                  <CardHeader>
                    <div className="text-3xl">📞</div>
                    <CardTitle className="text-base">Phone</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{phone}</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA button with Dialog */}
            <div>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button className="text-white bg-gray-900 dark:bg-white dark:text-gray-900 inline-flex items-center px-6 h-12 rounded-xl gap-2 w-max border border-gray-900 dark:border-white hover:scale-105 transition-transform">
                    <span className="font-semibold">Contact Me</span>
                    <ArrowUpRight className="size-4" />
                  </Button>
                </DialogTrigger>

                {/* Small Dialog */}
                <DialogContent className="!max-w-sm w-full bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6 rounded-xl shadow-lg">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-semibold mb-4">
                      Send a Message
                    </DialogTitle>
                  </DialogHeader>

                  {/* Contact form */}
                  <form
                    action="https://formsubmit.co/krushikbairaboina14@gmail.com"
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
                        rows={3}
                        required
                        className="w-full"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:scale-105 transition-transform"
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
