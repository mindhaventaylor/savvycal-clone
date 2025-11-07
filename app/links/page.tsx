'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardNav } from '@/components/dashboard/DashboardNav';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function LinksPage() {
  const router = useRouter();
  const [links, setLinks] = useState<any[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    duration: 30,
    description: '',
    color: '#2563eb'
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }

    const user = JSON.parse(userData);
    fetch('/api/links', {
      headers: { 'x-user-id': user.id }
    })
      .then(res => res.json())
      .then(data => setLinks(data.links));
  }, [router]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user')!);
    
    const response = await fetch('/api/links', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': user.id
      },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      const data = await response.json();
      setLinks([...links, data.link]);
      setShowCreateForm(false);
      setFormData({ name: '', slug: '', duration: 30, description: '', color: '#2563eb' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNav />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Scheduling Links</h1>
            <p className="text-gray-600 mt-1">Manage your scheduling links</p>
          </div>
          <Button onClick={() => setShowCreateForm(!showCreateForm)}>
            {showCreateForm ? 'Cancel' : 'Create New Link'}
          </Button>
        </div>

        {showCreateForm && (
          <Card className="mb-8">
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Create Scheduling Link</h2>
            </CardHeader>
            <CardBody>
              <form onSubmit={handleCreate} className="space-y-4">
                <Input
                  label="Link Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., 30 Minute Meeting"
                  required
                />
                <Input
                  label="URL Slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="e.g., 30min"
                  required
                />
                <Input
                  label="Duration (minutes)"
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe this meeting type..."
                  />
                </div>
                <Input
                  label="Color"
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                />
                <Button type="submit">Create Link</Button>
              </form>
            </CardBody>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {links.map((link: any) => (
            <Card key={link.id} hover>
              <CardBody>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div 
                      className="w-4 h-4 rounded-full mt-1" 
                      style={{ backgroundColor: link.color }}
                    ></div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{link.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{link.description}</p>
                      <div className="flex items-center space-x-4 mt-3">
                        <span className="text-sm text-gray-600">{link.duration} min</span>
                        <span className="text-sm text-gray-600">{link.bookings} bookings</span>
                        <span className={`px-2 py-1 text-xs rounded ${
                          link.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {link.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <div className="mt-3">
                        <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                          savvycal.com/demo/{link.slug}
                        </code>
                      </div>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {links.length === 0 && !showCreateForm && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No scheduling links yet</p>
            <Button className="mt-4" onClick={() => setShowCreateForm(true)}>
              Create Your First Link
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
