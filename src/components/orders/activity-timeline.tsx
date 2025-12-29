
'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { format } from 'date-fns';
import { CheckCircle, Clock, FileText } from 'lucide-react';

type Activity = {
  id: number;
  status: string;
  date: Date;
  description: string;
};

interface ActivityTimelineProps {
  activities: Activity[];
}

const statusIcons: { [key: string]: React.ReactNode } = {
  'Order Created': <Clock className="h-5 w-5 text-gray-500" />,
  'Quotation Sent': <FileText className="h-5 w-5 text-blue-500" />,
  'Order Confirmed': <CheckCircle className="h-5 w-5 text-green-500" />,
};

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Timeline</CardTitle>
        <CardDescription>Track the order progress from start to finish.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative pl-6">
          <div className="absolute left-0 top-0 h-full w-0.5 bg-border -translate-x-1/2 ml-3"></div>
          {activities.map((activity, index) => (
            <div key={activity.id} className="mb-6 flex items-start gap-4">
              <div className="z-10 flex h-6 w-6 items-center justify-center rounded-full bg-background ring-4 ring-background">
                {statusIcons[activity.status] || <Clock className="h-5 w-5" />}
              </div>
              <div className="flex-1 -mt-1.5">
                <p className="font-semibold">{activity.status}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                <time className="text-xs text-muted-foreground">
                  {format(activity.date, 'dd MMM, yyyy, hh:mm a')}
                </time>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
