import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Trash2,
  Users,
  Mail,
  Phone,
  Building,
  Package,
  Calendar,
  RefreshCw,
  LogOut,
  User,
  BarChart3,
  Settings,
  Leaf,
  ChevronDown,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { ContactSubmission, ContactListResponse, ContactFilters } from "@shared/contact";
import { useAuth } from "@/hooks/useAuth";

export default function Admin() {
  const { isAuthenticated, user, logout, loading } = useAuth();
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    inProgress: 0,
    completed: 0,
    thisWeek: 0,
    priority: { high: 0, medium: 0, low: 0 }
  });
  const [contactsLoading, setContactsLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<ContactSubmission | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalContacts, setTotalContacts] = useState(0);
  const [limit] = useState(10);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [filters, setFilters] = useState<ContactFilters>({
    status: '',
    inquiryType: '',
    products: '',
    priority: '',
    search: ''
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const statusColors = {
    'new': 'bg-blue-100 text-blue-800',
    'contacted': 'bg-yellow-100 text-yellow-800',
    'in-progress': 'bg-purple-100 text-purple-800',
    'completed': 'bg-green-100 text-green-800',
    'archived': 'bg-gray-100 text-gray-800'
  };

  const priorityColors = {
    'high': 'bg-red-100 text-red-800',
    'medium': 'bg-orange-100 text-orange-800',
    'low': 'bg-green-100 text-green-800'
  };

  const getAuthHeaders = () => ({
    'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
    'Content-Type': 'application/json'
  });

  const fetchContacts = async () => {
    try {
      setContactsLoading(true);
      const queryParams = new URLSearchParams({
        page: currentPage.toString(),
        limit: limit.toString(),
        ...Object.entries(filters).reduce((acc, [key, value]) => {
          if (value) acc[key] = value;
          return acc;
        }, {} as Record<string, string>)
      });

      const response = await fetch(`/api/contacts?${queryParams}`, {
        headers: getAuthHeaders()
      });
      
      if (response.ok) {
        const data: ContactListResponse = await response.json();
        setContacts(data.data);
        setTotalContacts(data.total);
      } else if (response.status === 401) {
        logout();
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setContactsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/contacts/stats', {
        headers: getAuthHeaders()
      });
      
      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const updateContactStatus = async (id: string, updates: Partial<ContactSubmission>) => {
    try {
      const response = await fetch(`/api/contacts/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        fetchContacts();
        fetchStats();
        if (selectedContact?._id === id) {
          setSelectedContact({...selectedContact, ...updates});
        }
      }
    } catch (error) {
      console.error('Error updating contact:', error);
    }
  };

  const deleteContact = async (id: string) => {
    if (!confirm('Are you sure you want to delete this contact?')) return;
    
    try {
      const response = await fetch(`/api/contacts/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      if (response.ok) {
        fetchContacts();
        fetchStats();
        if (selectedContact?._id === id) {
          setSelectedContact(null);
        }
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  const handleFilterChange = (key: keyof ContactFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters({
      status: '',
      inquiryType: '',
      products: '',
      priority: '',
      search: ''
    });
    setCurrentPage(1);
  };

  const exportContacts = () => {
    const csvContent = [
      ['Name', 'Email', 'Phone', 'Company', 'Inquiry Type', 'Products', 'Status', 'Priority', 'Date'],
      ...contacts.map(contact => [
        contact.name,
        contact.email,
        contact.phone,
        contact.company || '',
        contact.inquiryType,
        contact.products || '',
        contact.status,
        contact.priority,
        new Date(contact.createdAt).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contacts-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  useEffect(() => {
    fetchContacts();
    fetchStats();
  }, [currentPage, filters]);

  const totalPages = Math.ceil(totalContacts / limit);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'}`}>
        <div className="p-4">
          {/* Logo */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-gradient-to-br from-primary to-green-600 p-2 rounded-lg">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            {sidebarOpen && (
              <div>
                <span className="text-lg font-bold text-primary">AgroTrade</span>
                <div className="text-xs text-gray-500">Admin Panel</div>
              </div>
            )}
          </div>

          {/* User Info */}
          {sidebarOpen && user && (
            <div className="bg-gray-50 rounded-lg p-3 mb-6">
              <div className="flex items-center space-x-2">
                <div className="bg-primary/10 p-2 rounded-full">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {user.firstName} {user.lastName}
                  </div>
                  <div className="text-xs text-gray-500 truncate">{user.role}</div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="space-y-2">
            <a
              href="#"
              className="flex items-center space-x-3 px-3 py-2 text-gray-700 rounded-lg bg-primary/10 text-primary"
            >
              <BarChart3 className="h-5 w-5" />
              {sidebarOpen && <span>Dashboard</span>}
            </a>
            <a
              href="#"
              className="flex items-center space-x-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
            >
              <Mail className="h-5 w-5" />
              {sidebarOpen && <span>Contacts</span>}
            </a>
            {user?.role === 'admin' && (
              <a
                href="#"
                className="flex items-center space-x-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
              >
                <Settings className="h-5 w-5" />
                {sidebarOpen && <span>Settings</span>}
              </a>
            )}
          </nav>

          {/* Stats Cards */}
          {sidebarOpen && (
            <div className="mt-8 space-y-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-2xl font-bold text-blue-700">{stats.total}</div>
                <div className="text-sm text-blue-600">Total Contacts</div>
              </div>
              <div className="bg-orange-50 p-3 rounded-lg">
                <div className="text-2xl font-bold text-orange-700">{stats.new}</div>
                <div className="text-sm text-orange-600">New Inquiries</div>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <div className="text-2xl font-bold text-purple-700">{stats.inProgress}</div>
                <div className="text-sm text-purple-600">In Progress</div>
              </div>
            </div>
          )}

          {/* Logout */}
          <div className="absolute bottom-4 left-4 right-4">
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className={`${sidebarOpen ? 'w-full' : 'w-8 h-8 p-0'}`}
            >
              <LogOut className="h-4 w-4" />
              {sidebarOpen && <span className="ml-2">Logout</span>}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                ☰
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Contact Management</h1>
                <p className="text-gray-600">Manage customer inquiries and leads</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Button variant="outline" onClick={exportContacts}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => { fetchContacts(); fetchStats(); }}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6">
          {/* Filters */}
          {showFilters && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search contacts..."
                        value={filters.search || ''}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={filters.status || ''}
                      onChange={(e) => handleFilterChange('status', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">All Statuses</option>
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                    <select
                      value={filters.priority || ''}
                      onChange={(e) => handleFilterChange('priority', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">All Priorities</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Inquiry Type</label>
                    <select
                      value={filters.inquiryType || ''}
                      onChange={(e) => handleFilterChange('inquiryType', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">All Types</option>
                      <option value="Bulk Purchase Inquiry">Bulk Purchase</option>
                      <option value="Export Requirements">Export Requirements</option>
                      <option value="Product Samples">Product Samples</option>
                      <option value="Partnership Opportunity">Partnership</option>
                      <option value="General Information">General Info</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <Button variant="outline" onClick={resetFilters} className="w-full">
                      Reset Filters
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Contacts Table */}
          <div className="flex gap-6">
            <div className={`${selectedContact ? 'w-2/3' : 'w-full'} transition-all duration-300`}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Contact Submissions</CardTitle>
                    <Badge variant="secondary">{totalContacts} total</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {contactsLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                      <p>Loading contacts...</p>
                    </div>
                  ) : contacts.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Mail className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No contacts found</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Contact</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Company</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Inquiry</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Priority</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {contacts.map((contact) => (
                            <tr key={contact._id} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-3 px-4">
                                <div>
                                  <div className="font-medium text-gray-900">{contact.name}</div>
                                  <div className="text-sm text-gray-500">{contact.email}</div>
                                  <div className="text-sm text-gray-500">{contact.phone}</div>
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="text-gray-900">{contact.company || 'N/A'}</div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="text-sm">
                                  <div className="font-medium">{contact.inquiryType}</div>
                                  <div className="text-gray-500">{contact.products || 'N/A'}</div>
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <select
                                  value={contact.status}
                                  onChange={(e) => updateContactStatus(contact._id, { status: e.target.value as any })}
                                  className={`text-xs px-2 py-1 rounded-full border-0 ${statusColors[contact.status]}`}
                                >
                                  <option value="new">New</option>
                                  <option value="contacted">Contacted</option>
                                  <option value="in-progress">In Progress</option>
                                  <option value="completed">Completed</option>
                                  <option value="archived">Archived</option>
                                </select>
                              </td>
                              <td className="py-3 px-4">
                                <select
                                  value={contact.priority}
                                  onChange={(e) => updateContactStatus(contact._id, { priority: e.target.value as any })}
                                  className={`text-xs px-2 py-1 rounded-full border-0 ${priorityColors[contact.priority]}`}
                                >
                                  <option value="high">High</option>
                                  <option value="medium">Medium</option>
                                  <option value="low">Low</option>
                                </select>
                              </td>
                              <td className="py-3 px-4 text-sm text-gray-500">
                                {new Date(contact.createdAt).toLocaleDateString()}
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setSelectedContact(contact)}
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  {user?.role === 'admin' && (
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => deleteContact(contact._id)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-between mt-6">
                      <div className="text-sm text-gray-500">
                        Showing {(currentPage - 1) * limit + 1} to {Math.min(currentPage * limit, totalContacts)} of {totalContacts} contacts
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={currentPage === 1}
                          onClick={() => setCurrentPage(prev => prev - 1)}
                        >
                          Previous
                        </Button>
                        <span className="flex items-center px-3 text-sm">
                          Page {currentPage} of {totalPages}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={currentPage === totalPages}
                          onClick={() => setCurrentPage(prev => prev + 1)}
                        >
                          Next
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Detail Sidebar */}
            {selectedContact && (
              <div className="w-1/3 transition-all duration-300">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Contact Details</CardTitle>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedContact(null)}
                      >
                        ×
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Contact Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span>{selectedContact.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <span>{selectedContact.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <span>{selectedContact.phone}</span>
                        </div>
                        {selectedContact.company && (
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4 text-gray-400" />
                            <span>{selectedContact.company}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Inquiry Details</h3>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-gray-600">Type:</span> {selectedContact.inquiryType}
                        </div>
                        {selectedContact.products && (
                          <div>
                            <span className="text-gray-600">Products:</span> {selectedContact.products}
                          </div>
                        )}
                        {selectedContact.quantity && (
                          <div>
                            <span className="text-gray-600">Quantity:</span> {selectedContact.quantity}
                          </div>
                        )}
                        <div>
                          <span className="text-gray-600">Date:</span> {new Date(selectedContact.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Message</h3>
                      <div className="bg-gray-50 p-3 rounded-lg text-sm">
                        {selectedContact.message}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Status & Priority</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Status</label>
                          <select
                            value={selectedContact.status}
                            onChange={(e) => {
                              const newStatus = e.target.value as any;
                              updateContactStatus(selectedContact._id, { status: newStatus });
                              setSelectedContact({...selectedContact, status: newStatus});
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="archived">Archived</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Priority</label>
                          <select
                            value={selectedContact.priority}
                            onChange={(e) => {
                              const newPriority = e.target.value as any;
                              updateContactStatus(selectedContact._id, { priority: newPriority });
                              setSelectedContact({...selectedContact, priority: newPriority});
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          >
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Notes</h3>
                      <textarea
                        value={selectedContact.notes || ''}
                        onChange={(e) => {
                          const newNotes = e.target.value;
                          setSelectedContact({...selectedContact, notes: newNotes});
                        }}
                        onBlur={() => updateContactStatus(selectedContact._id, { notes: selectedContact.notes })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        rows={3}
                        placeholder="Add internal notes..."
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
