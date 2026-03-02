import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";



actor {
  include MixinStorage();

  type Content = {
    id : Text;
    text : Text;
    image : ?Storage.ExternalBlob;
    music : ?Storage.ExternalBlob;
  };

  module Content {
    public func compare(content1 : Content, content2 : Content) : Order.Order {
      Text.compare(content1.id, content2.id);
    };
  };

  type Settings = {
    musicEnabled : Bool;
  };

  let contents = Map.empty<Text, Content>();

  var settings : Settings = {
    musicEnabled = true;
  };

  public shared ({ caller }) func toggleMusic() : async Bool {
    settings := { settings with musicEnabled = not settings.musicEnabled };
    settings.musicEnabled;
  };

  public shared ({ caller }) func addContent(id : Text, text : Text, image : ?Storage.ExternalBlob) : async () {
    contents.add(id, { id; text; image; music = null });
  };

  public shared ({ caller }) func updateText(id : Text, newText : Text) : async () {
    switch (contents.get(id)) {
      case (null) { Runtime.trap("Text content with id " # id # " does not exist.") };
      case (?content) {
        let updatedContent : Content = {
          id = content.id;
          text = newText;
          image = content.image;
          music = content.music;
        };
        contents.add(id, updatedContent);
      };
    };
  };

  public shared ({ caller }) func updateImage(id : Text, newImage : Storage.ExternalBlob) : async () {
    switch (contents.get(id)) {
      case (null) { Runtime.trap("Content with id " # id # " does not exist.") };
      case (?content) {
        let updatedContent : Content = {
          id = content.id;
          text = content.text;
          image = ?newImage;
          music = content.music;
        };
        contents.add(id, updatedContent);
      };
    };
  };

  public shared ({ caller }) func updateMusic(id : Text, newMusic : Storage.ExternalBlob) : async () {
    switch (contents.get(id)) {
      case (null) { Runtime.trap("Content with id " # id # " does not exist.") };
      case (?content) {
        let updatedContent : Content = {
          id = content.id;
          text = content.text;
          image = content.image;
          music = ?newMusic;
        };
        contents.add(id, updatedContent);
      };
    };
  };

  public shared ({ caller }) func deleteContent(id : Text) : async () {
    switch (contents.get(id)) {
      case (null) { Runtime.trap("Content with id " # id # " does not exist.") };
      case (?_) {
        contents.remove(id);
      };
    };
  };

  public query ({ caller }) func getAllContent() : async [Content] {
    contents.values().toArray().sort();
  };

  public query ({ caller }) func getContent(id : Text) : async ?Content {
    contents.get(id);
  };

  public query ({ caller }) func getSettings() : async Settings {
    settings;
  };
};
