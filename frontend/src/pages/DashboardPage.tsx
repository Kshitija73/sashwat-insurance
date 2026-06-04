import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FileText, Download, CreditCard, Shield } from 'lucide-react';
import { policyService } from '@/services/policyService';
import { Policy } from '@/types';
import { useAuth } from '@/context/AuthContext';

const DashboardPage = () => {
  const { user } = useAuth();
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPolicies();
  }, []);

  const loadPolicies = async () => {
    try {
      const data = await policyService.getUserPolicies();
      setPolicies(data);
    } catch (error) {
      console.error('Failed to load policies', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'EXPIRED': return 'bg-red-100 text-red-800';
      case 'LAPSED': return 'bg-yellow-100 text-yellow-800';
      case 'MATURED': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-primary text-white py-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Welcome back, {user?.firstName}!
            </h1>
            <p className="text-gray-100">Manage your policies and account</p>
          </motion.div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="py-12">
        <div className="container-custom">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { icon: Shield, label: 'Active Policies', value: policies.filter(p => p.status === 'ACTIVE').length, color: 'bg-blue-500' },
              { icon: FileText, label: 'Total Policies', value: policies.length, color: 'bg-green-500' },
              { icon: CreditCard, label: 'Premium Due', value: '₹0', color: 'bg-orange-500' },
              { icon: Download, label: 'Documents', value: policies.length, color: 'bg-purple-500' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Policies List */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Your Policies</h2>
            
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              </div>
            ) : policies.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Shield className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>No policies found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {policies.map((policy) => (
                  <motion.div
                    key={policy.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold">{policy.productName}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(policy.status)}`}>
                            {policy.status}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-4">Policy No: {policy.policyNumber}</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Coverage</p>
                            <p className="font-semibold">₹{policy.coverageAmount?.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Premium</p>
                            <p className="font-semibold">₹{policy.premiumAmount?.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Term</p>
                            <p className="font-semibold">{policy.policyTerm} Years</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Start Date</p>
                            <p className="font-semibold">{new Date(policy.startDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4 md:mt-0 md:ml-6 flex flex-col gap-2">
                        <button className="btn-outline py-2 px-4 text-sm flex items-center justify-center">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </button>
                        <button className="btn-primary py-2 px-4 text-sm">
                          Pay Premium
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
