import Text "mo:core/Text";
import List "mo:core/List";

actor {
  type Inquiry = {
    name : Text;
    email : Text;
    message : Text;
  };

  let inquiries = List.empty<Inquiry>();

  public shared ({ caller }) func submitInquiry(name : Text, email : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      name;
      email;
      message;
    };
    inquiries.add(inquiry);
  };
};
