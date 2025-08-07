import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Contact } from "@/types";
import { Plus, Save, UserPlus } from "lucide-react";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

interface ContactFormProps {
  contact?: Contact;
  onSubmit: (contact: Omit<Contact, "id">) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export const ContactForm = ({
  contact,
  onSubmit,
  onCancel,
  isEditing = false,
}: ContactFormProps) => {
  const [formData, setFormData] = useState({
    name: contact?.name || "",
    email: contact?.email || "",
    phone: contact?.phone || "",
    address: contact?.address || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange =
    (field: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  return (
    <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          {isEditing ? (
            <Save className="h-5 w-5 text-assistant-blue" />
          ) : (
            <UserPlus className="h-5 w-5 text-assistant-green" />
          )}
          {isEditing ? "Edit Contact" : "Add New Contact"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="space-y-2">
            <Label
              htmlFor="name"
              className="text-sm font-medium"
            >
              Full Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={handleChange("name")}
              placeholder="Enter full name"
              required
              className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-sm font-medium"
            >
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange("email")}
              placeholder="Enter email address"
              required
              className="transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="phone"
              className="text-sm font-medium"
            >
              Phone Number
            </Label>
            <PhoneInput
              country={"us"}
              value={formData.phone}
              onChange={(Value) =>
                setFormData((prev) => ({ ...prev, phone: Value }))
              }
              placeholder="Enter phone number"
              inputStyle={{background: "transparent",paddingInline: "60px", paddingBlock: "22px", width: "100%"}}
              buttonStyle={{ background: "transparent", padding: "8px" }}
              dropdownStyle={{ background: "black", color: "white", border: "1px solid white", marginTop: "20px"}}
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="address"
              className="text-sm font-medium"
            >
              Address
            </Label>
            <Textarea
              id="address"
              value={formData.address}
              onChange={handleChange("address")}
              placeholder="Enter full address"
              required
              className="min-h-[100px] transition-all duration-200 focus:ring-2 focus:ring-assistant-blue/50 resize-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1 h-11 bg-gradient-to-r from-assistant-blue to-assistant-blue-light hover:from-assistant-blue-light hover:to-assistant-blue transition-all duration-300 shadow-button"
            >
              {isEditing ? (
                <Save className="mr-2 h-4 w-4" />
              ) : (
                <Plus className="mr-2 h-4 w-4" />
              )}
              {isEditing ? "Update Contact" : "Add Contact"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="px-6 h-11 hover:bg-secondary/80 transition-all duration-200"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
