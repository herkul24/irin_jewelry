
'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { CreditCard, Truck, Lock, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Checkbox } from '../../components/ui/checkbox';
import { useCart } from '../../lib/cart';
import CheckoutSummary from '../../components/checkout-summary';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    // Shipping Address
    shippingFirstName: (session?.user as any)?.firstName || '',
    shippingLastName: (session?.user as any)?.lastName || '',
    shippingEmail: session?.user?.email || '',
    shippingPhone: '',
    shippingAddress: '',
    shippingCity: '',
    shippingPostal: '',
    shippingCountry: 'Schweiz',
    
    // Billing Address
    billingDifferent: false,
    billingFirstName: '',
    billingLastName: '',
    billingEmail: '',
    billingPhone: '',
    billingAddress: '',
    billingCity: '',
    billingPostal: '',
    billingCountry: 'Schweiz',
    
    // Payment
    paymentMethod: 'stripe',
    
    // Notes
    notes: '',
  });

  const totalPrice = getTotalPrice();
  const shippingCost = totalPrice >= 100 ? 0 : 9.90;
  const finalTotal = totalPrice + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!session?.user) {
      toast.error('Bitte melden Sie sich an');
      router.push('/auth/signin?callbackUrl=/checkout');
      return;
    }

    if (items.length === 0) {
      toast.error('Ihr Warenkorb ist leer');
      router.push('/cart');
      return;
    }

    // Validation
    if (!formData.shippingFirstName || !formData.shippingLastName || 
        !formData.shippingEmail || !formData.shippingAddress || 
        !formData.shippingCity || !formData.shippingPostal) {
      toast.error('Bitte füllen Sie alle Pflichtfelder aus');
      return;
    }

    setIsLoading(true);

    try {
      // Create order
      const orderData = {
        items: items.map(item => ({
          productId: item.id,
          productName: item.name,
          productImage: item.image,
          quantity: item.quantity,
          price: item.price,
          size: item.size,
        })),
        totalAmount: finalTotal,
        paymentMethod: formData.paymentMethod,
        shippingAddress: {
          name: `${formData.shippingFirstName} ${formData.shippingLastName}`,
          email: formData.shippingEmail,
          phone: formData.shippingPhone,
          address: formData.shippingAddress,
          city: formData.shippingCity,
          postal: formData.shippingPostal,
          country: formData.shippingCountry,
        },
        billingAddress: formData.billingDifferent ? {
          name: `${formData.billingFirstName} ${formData.billingLastName}`,
          email: formData.billingEmail,
          phone: formData.billingPhone,
          address: formData.billingAddress,
          city: formData.billingCity,
          postal: formData.billingPostal,
          country: formData.billingCountry,
        } : null,
        notes: formData.notes,
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (response.ok) {
        // Clear cart
        clearCart();
        
        // Redirect to success page or payment processing
        toast.success('Bestellung erfolgreich aufgegeben!');
        router.push(`/orders/${data.order.orderNumber}`);
      } else {
        toast.error(data.error || 'Ein Fehler ist aufgetreten');
      }
    } catch (error) {
      toast.error('Ein Fehler ist aufgetreten');
    } finally {
      setIsLoading(false);
    }
  };

  if (!session?.user) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Anmeldung erforderlich
        </h2>
        <p className="text-gray-600 mb-8">
          Bitte melden Sie sich an, um Ihre Bestellung abzuschließen.
        </p>
        <Button onClick={() => router.push('/auth/signin?callbackUrl=/checkout')}>
          Anmelden
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Zurück
        </Button>
        <h1 className="text-3xl font-bold text-gray-900">Kasse</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Checkout Form */}
        <div className="space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Shipping Address */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-2 mb-4">
                <Truck className="h-5 w-5 text-amber-500" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Lieferadresse
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="shippingFirstName">Vorname *</Label>
                  <Input
                    id="shippingFirstName"
                    name="shippingFirstName"
                    value={formData.shippingFirstName}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <Label htmlFor="shippingLastName">Nachname *</Label>
                  <Input
                    id="shippingLastName"
                    name="shippingLastName"
                    value={formData.shippingLastName}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="shippingEmail">E-Mail *</Label>
                  <Input
                    id="shippingEmail"
                    name="shippingEmail"
                    type="email"
                    value={formData.shippingEmail}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="shippingPhone">Telefon</Label>
                  <Input
                    id="shippingPhone"
                    name="shippingPhone"
                    value={formData.shippingPhone}
                    onChange={handleChange}
                    disabled={isLoading}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="shippingAddress">Adresse *</Label>
                  <Input
                    id="shippingAddress"
                    name="shippingAddress"
                    value={formData.shippingAddress}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <Label htmlFor="shippingCity">Stadt *</Label>
                  <Input
                    id="shippingCity"
                    name="shippingCity"
                    value={formData.shippingCity}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <Label htmlFor="shippingPostal">PLZ *</Label>
                  <Input
                    id="shippingPostal"
                    name="shippingPostal"
                    value={formData.shippingPostal}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="shippingCountry">Land</Label>
                  <Select 
                    value={formData.shippingCountry || "Schweiz"} 
                    onValueChange={(value) => handleSelectChange('shippingCountry', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Schweiz">Schweiz</SelectItem>
                      <SelectItem value="Deutschland">Deutschland</SelectItem>
                      <SelectItem value="Österreich">Österreich</SelectItem>
                      <SelectItem value="Liechtenstein">Liechtenstein</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-2 mb-4">
                <CreditCard className="h-5 w-5 text-amber-500" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Zahlungsart
                </h2>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="stripe"
                    checked={formData.paymentMethod === 'stripe'}
                    onChange={handleChange}
                    className="text-amber-500"
                  />
                  <CreditCard className="h-5 w-5 text-gray-400" />
                  <span>Kreditkarte (Stripe)</span>
                </label>
                
                <label className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === 'paypal'}
                    onChange={handleChange}
                    className="text-amber-500"
                  />
                  <div className="h-5 w-5 bg-blue-600 rounded-sm flex items-center justify-center">
                    <span className="text-white text-xs font-bold">P</span>
                  </div>
                  <span>PayPal</span>
                </label>
                
                <label className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="twint"
                    checked={formData.paymentMethod === 'twint'}
                    onChange={handleChange}
                    className="text-amber-500"
                  />
                  <div className="h-5 w-5 bg-blue-500 rounded-sm flex items-center justify-center">
                    <span className="text-white text-xs font-bold">T</span>
                  </div>
                  <span>Twint</span>
                </label>
              </div>
            </div>

            {/* Order Notes */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Anmerkungen (optional)
              </h2>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Besondere Wünsche oder Anmerkungen zu Ihrer Bestellung..."
                disabled={isLoading}
              />
            </div>

            {/* Submit Button */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-2 mb-4">
                <Lock className="h-4 w-4 text-green-500" />
                <span className="text-sm text-gray-600">
                  Ihre Daten werden sicher übertragen
                </span>
              </div>
              
              <Button
                type="submit"
                disabled={isLoading || items.length === 0}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white"
                size="lg"
              >
                {isLoading ? 'Bestellung wird verarbeitet...' : `Kostenpflichtig bestellen - CHF ${finalTotal.toFixed(2)}`}
              </Button>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-8 lg:h-fit">
          <CheckoutSummary
            items={items}
            subtotal={totalPrice}
            shippingCost={shippingCost}
            total={finalTotal}
          />
        </div>
      </div>
    </div>
  );
}
