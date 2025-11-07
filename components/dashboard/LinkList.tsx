import React from 'react';
import { Card, CardHeader, CardBody } from '../ui/Card';
import Link from 'next/link';

interface SchedulingLink {
  id: string;
  name: string;
  slug: string;
  duration: number;
  bookings: number;
  active: boolean;
  color: string;
}

interface LinkListProps {
  links: SchedulingLink[];
}

export function LinkList({ links }: LinkListProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">Scheduling Links</h2>
          <Link href="/links" className="text-sm text-blue-600 hover:text-blue-700">
            View all
          </Link>
        </div>
      </CardHeader>
      <CardBody className="divide-y divide-gray-200">
        {links.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No scheduling links yet</p>
        ) : (
          links.map((link) => (
            <div key={link.id} className="py-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: link.color }}
                ></div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900">{link.name}</h3>
                  <p className="text-xs text-gray-500">{link.duration} minutes</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">{link.bookings} bookings</span>
                <span className={`px-2 py-1 text-xs rounded ${
                  link.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {link.active ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          ))
        )}
      </CardBody>
    </Card>
  );
}
