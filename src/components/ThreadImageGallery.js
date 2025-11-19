import React, { useState } from 'react';
import { View, StyleSheet, Text, Image, ScrollView, Platform, TouchableOpacity, Modal, Animated } from 'react-native';

const ThreadImageGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [scaleValues] = useState(
    Array(9).fill().map(() => new Animated.Value(1))
  );
  // Import images statically for React Native
  const threadImages = [
    {
      name: 'UN Thread',
      description: 'Unified National thread',
      color: '#CE93D8',
      icon: '🇺🇸',
      image: require('../../assets/thread-images/un-thread@260w.jpg')
    },
    {
      name: 'NPT (National Pipe Thread)',
      description: 'NPT tapered pipe thread',
      color: '#F06292',
      icon: '🚿',
      image: require('../../assets/thread-images/pipe-thread-1@260w.jpg')
    },
    {
      name: 'NPS (National Pipe Straight)', 
      description: 'NPS straight pipe thread',
      color: '#AED581',
      icon: '�',
      image: require('../../assets/thread-images/pipe-thread-2@260w.jpg')
    },
    {
      name: 'BSPP Thread',
      description: 'British Standard Pipe Parallel',
      color: '#FF6B6B',
      icon: '�',
      image: require('../../assets/thread-images/bspp@279w.jpg')
    },
    {
      name: 'Buttress Thread', 
      description: 'Asymmetric thread profile',
      color: '#4ECDC4',
      icon: '⚙️',
      image: require('../../assets/thread-images/buttress-thread@260w.jpg')
    },
    {
      name: 'Trapezoidal Thread',
      description: 'ACME/Metric trapezoidal',
      color: '#FFB74D',
      icon: '�',
      image: require('../../assets/thread-images/trapezoidal-thread@260w.jpg')
    },
    {
      name: 'Cycle Thread',
      description: 'Bicycle threading standard', 
      color: '#45B7D1',
      icon: '�',
      image: require('../../assets/thread-images/cycle-thread@260w.jpg')
    },
    {
      name: 'Knuckle Thread',
      description: 'Rounded thread profile',
      color: '#98D8C8',
      icon: '�',
      image: require('../../assets/thread-images/knuckle-thread@260w.jpg')
    },
    {
      name: 'Edison Thread',
      description: 'Light bulb threading',
      color: '#FFA07A',
      icon: '💡',
      image: require('../../assets/thread-images/edison-thread@260w.jpg')
    },
  ];

  const handleImagePress = (threadInfo, index) => {
    // Animate scale up and then back down
    Animated.sequence([
      Animated.timing(scaleValues[index], {
        toValue: 1.1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValues[index], {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    // Show enlarged image in modal
    setSelectedImage(threadInfo);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const renderThreadImage = (threadInfo, index) => {
    return (
      <TouchableOpacity 
        key={index} 
        style={styles.imageContainer}
        onPress={() => handleImagePress(threadInfo, index)}
        activeOpacity={0.8}
      >
        <Animated.View style={{ transform: [{ scale: scaleValues[index] }] }}>
          <Image 
            source={threadInfo.image}
            style={styles.threadImage}
            resizeMode="contain"
          />
        </Animated.View>
        <Text style={styles.imageTitle}>{threadInfo.name}</Text>
        <Text style={styles.imageDescription}>{threadInfo.description}</Text>
        <Text style={styles.tapHint}>Tap to enlarge</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={true}
        style={styles.gallery}
        contentContainerStyle={styles.galleryContent}
        bounces={true}
        pagingEnabled={false}
      >
        {threadImages.map(renderThreadImage)}
      </ScrollView>
      <Text style={styles.scrollHint}>← Scroll to see all {threadImages.length} thread types →</Text>
      
      {/* Modal for enlarged image */}
      <Modal
        visible={selectedImage !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={closeModal}
        >
          <View style={styles.modalContent}>
            {selectedImage && (
              <>
                <Image 
                  source={selectedImage.image}
                  style={styles.enlargedImage}
                  resizeMode="contain"
                />
                <View style={styles.modalTextContainer}>
                  <Text style={styles.modalTitle}>{selectedImage.name}</Text>
                  <Text style={styles.modalDescription}>{selectedImage.description}</Text>
                  <Text style={styles.modalHint}>Tap anywhere to close</Text>
                </View>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
  },
  gallery: {
    paddingVertical: 10,
  },
  galleryContent: {
    paddingHorizontal: 10,
    paddingRight: 20, // Extra padding at the end
  },
  imageContainer: {
    marginHorizontal: 6,
    alignItems: 'center',
    width: 140, // Reduced from 180
  },
  threadImage: {
    width: 130, // Reduced from 160
    height: 95, // Reduced from 120
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imageTitle: {
    fontSize: 13, // Slightly smaller
    fontWeight: 'bold',
    color: '#333',
    marginTop: 6,
    textAlign: 'center',
  },
  imageDescription: {
    fontSize: 11, // Slightly smaller
    color: '#666',
    marginTop: 3,
    textAlign: 'center',
    lineHeight: 14,
  },
  tapHint: {
    fontSize: 10,
    color: '#007AFF',
    marginTop: 2,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  scrollHint: {
    textAlign: 'center',
    fontSize: 12,
    color: '#007AFF',
    fontStyle: 'italic',
    marginTop: 8,
    marginBottom: 5,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    maxWidth: '90%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  enlargedImage: {
    width: Platform.OS === 'web' ? 400 : 300,
    height: Platform.OS === 'web' ? 300 : 225,
    borderRadius: 10,
  },
  modalTextContainer: {
    marginTop: 15,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 10,
  },
  modalHint: {
    fontSize: 14,
    color: '#007AFF',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});

export default ThreadImageGallery;