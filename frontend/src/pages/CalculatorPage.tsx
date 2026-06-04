import { motion } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calculator, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { calculatorService } from '@/services/calculatorService';

interface CalculatorForm {
  age: number;
  coverageAmount: number;
  policyTerm: number;
  productType: string;
  smoker: boolean;
  gender: 'MALE' | 'FEMALE';
}

const CalculatorPage = () => {
  const [result, setResult] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<CalculatorForm>();

  const onSubmit = async (data: CalculatorForm) => {
    setIsCalculating(true);
    try {
      const response = await calculatorService.calculatePremium(data);
      setResult(response);
      toast.success('Premium calculated successfully!');
    } catch (error) {
      toast.error('Failed to calculate premium');
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Premium Calculator
            </h1>
            <p className="text-xl text-gray-100">
              Get instant premium quotes tailored to your needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-xl p-8"
              >
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-primary p-3 rounded-lg">
                    <Calculator className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold ml-4">Calculate Your Premium</h2>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Age */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Age *
                    </label>
                    <input
                      type="number"
                      {...register('age', { required: true, min: 18, max: 65 })}
                      className="input-field"
                      placeholder="Enter your age"
                    />
                    {errors.age && (
                      <p className="text-red-500 text-sm mt-1">Age must be between 18 and 65</p>
                    )}
                  </div>

                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Gender *
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="MALE"
                          {...register('gender', { required: true })}
                          className="mr-2"
                        />
                        Male
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="FEMALE"
                          {...register('gender', { required: true })}
                          className="mr-2"
                        />
                        Female
                      </label>
                    </div>
                  </div>

                  {/* Coverage Amount */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Coverage Amount (₹) *
                    </label>
                    <select {...register('coverageAmount', { required: true })} className="input-field">
                      <option value="">Select coverage</option>
                      <option value="2500000">25 Lakhs</option>
                      <option value="5000000">50 Lakhs</option>
                      <option value="10000000">1 Crore</option>
                      <option value="20000000">2 Crores</option>
                      <option value="50000000">5 Crores</option>
                    </select>
                  </div>

                  {/* Policy Term */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Policy Term (Years) *
                    </label>
                    <select {...register('policyTerm', { required: true })} className="input-field">
                      <option value="">Select term</option>
                      <option value="10">10 Years</option>
                      <option value="15">15 Years</option>
                      <option value="20">20 Years</option>
                      <option value="25">25 Years</option>
                      <option value="30">30 Years</option>
                    </select>
                  </div>

                  {/* Product Type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Product Type *
                    </label>
                    <select {...register('productType', { required: true })} className="input-field">
                      <option value="">Select product</option>
                      <option value="TERM">Term Life Insurance</option>
                      <option value="WHOLE_LIFE">Whole Life Insurance</option>
                      <option value="ENDOWMENT">Endowment Plan</option>
                      <option value="ULIP">ULIP</option>
                    </select>
                  </div>

                  {/* Smoker */}
                  <div>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        {...register('smoker')}
                        className="mr-2"
                      />
                      <span className="text-sm font-semibold text-gray-700">I am a smoker</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isCalculating}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isCalculating ? 'Calculating...' : 'Calculate Premium'}
                  </button>
                </form>
              </motion.div>

              {/* Result */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                {result ? (
                  <div className="bg-gradient-to-br from-primary-600 to-secondary-600 rounded-2xl shadow-xl p-8 text-white">
                    <h3 className="text-2xl font-bold mb-6">Your Premium Quote</h3>
                    
                    <div className="space-y-6">
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                        <div className="text-sm font-semibold mb-2">Monthly Premium</div>
                        <div className="text-4xl font-bold">₹{result.monthlyPremium?.toLocaleString()}</div>
                      </div>

                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                        <div className="text-sm font-semibold mb-2">Annual Premium</div>
                        <div className="text-3xl font-bold">₹{result.annualPremium?.toLocaleString()}</div>
                      </div>

                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                        <div className="text-sm font-semibold mb-2">Total Premium (Full Term)</div>
                        <div className="text-3xl font-bold">₹{result.totalPremium?.toLocaleString()}</div>
                      </div>

                      <div className="pt-6 border-t border-white/20">
                        <h4 className="font-semibold mb-3">Coverage Details</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Coverage Amount:</span>
                            <span className="font-semibold">₹{result.coverageAmount?.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Policy Term:</span>
                            <span className="font-semibold">{result.policyTerm} Years</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Age:</span>
                            <span className="font-semibold">{result.age} Years</span>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-white text-primary-700 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center">
                        <Download className="w-5 h-5 mr-2" />
                        Download Quote
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl shadow-xl p-8 h-full flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <Calculator className="w-16 h-16 mx-auto mb-4" />
                      <p>Fill the form to calculate your premium</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CalculatorPage;
