import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

interface EducationDialogProps {
  number: number;
}

export function EducationDialog({ number }: EducationDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="lg"
          className="bg-secondary/20 hover:bg-secondary/30 border-2"
        >
          <BookOpen className="w-5 h-5 mr-2" />
          ব্যাখ্যা ও শিক্ষা
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            বর্গ ও বর্গমূল - ব্যাখ্যা ও শিক্ষা
          </DialogTitle>
          <DialogDescription className="text-center">
            গ্রিড প্যাটার্নের মাধ্যমে গাণিতিক ধারণা বুঝুন
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 mt-6">
          {/* How to Use */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-primary">📋</span>
                কীভাবে ব্যবহার করবেন
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-primary">নিয়ন্ত্রণ:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      স্লাইডার বা ইনপুট দিয়ে ১-১০ পর্যন্ত সংখ্যা পরিবর্তন করুন
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      দ্রুত নির্বাচনের জন্য প্রিসেট বাটন ব্যবহার করুন
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      বর্তমান সংখ্যার বর্গ তাৎক্ষণিক দেখুন
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-primary">৩ডি দৃশ্য:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      মাউস দিয়ে টেনে ৩ডি গ্রিড ঘুরান
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      কিউবের উপর হোভার করে বিশেষ প্রভাব দেখুন
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      স্ক্রল করে জুম ইন/আউট করুন
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mathematical Concepts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-primary">🧮</span>
                গাণিতিক ধারণা
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-primary">বর্গ (Square):</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• একটি সংখ্যাকে নিজের সাথে গুণ করলে বর্গ পাওয়া যায়</li>
                      <li>• প্রতিটি কিউব একটি একক প্রতিনিধিত্ব করে</li>
                      <li>• গ্রিডের মোট কিউব = সংখ্যার বর্গ</li>
                      <li>• {number} × {number} = {number * number} কিউব</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-primary">বর্গমূল (Square Root):</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• বর্গমূল হল বর্গের বিপরীত প্রক্রিয়া</li>
                      <li>• √{number * number} = {number}</li>
                      <li>• গ্রিডের একপাশে কতটি কিউব আছে তা বর্গমূল</li>
                      <li>• বর্গক্ষেত্রের বাহুর দৈর্ঘ্য = বর্গমূল</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-primary/10 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-primary">উদাহরণ (বর্তমান সংখ্যা: {number}):</h4>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <strong>বর্গ:</strong><br />
                      {number}² = {number} × {number} = {number * number}
                    </div>
                    <div>
                      <strong>বর্গমূল:</strong><br />
                      √{number * number} = {number}
                    </div>
                    <div>
                      <strong>গ্রিড:</strong><br />
                      {number} × {number} = {number * number} কিউব
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-primary">দৈনন্দিন জীবনে প্রয়োগ:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• জমির ক্ষেত্রফল হিসাব (বর্গমিটার)</li>
                    <li>• টাইলস বা ব্লকের সংখ্যা নির্ধারণ</li>
                    <li>• স্থাপত্য ও নির্মাণ কাজে</li>
                    <li>• কম্পিউটার গ্রাফিক্স ও গেমিং</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Practice Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-primary">💡</span>
                অনুশীলনের টিপস
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">সহজ বর্গ মনে রাখুন:</h4>
                  <ul className="space-y-1">
                    <li>• 1² = 1</li>
                    <li>• 2² = 4</li>
                    <li>• 3² = 9</li>
                    <li>• 4² = 16</li>
                    <li>• 5² = 25</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">দ্রুত গণনার কৌশল:</h4>
                  <ul className="space-y-1">
                    <li>• প্যাটার্ন চিনুন: 1, 4, 9, 16, 25...</li>
                    <li>• ভিজ্যুয়াল গ্রিড কল্পনা করুন</li>
                    <li>• ছোট সংখ্যা দিয়ে শুরু করুন</li>
                    <li>• নিয়মিত অনুশীলন করুন</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}